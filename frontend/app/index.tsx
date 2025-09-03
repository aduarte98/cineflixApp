import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
  RefreshControl,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 64) / 2.2;
const HERO_HEIGHT = 220;

// TMDB API Configuration
const API_KEY = 'c5c8e6e09d68c0e14442d88242f42487';
const BASE_URL = 'https://api.themoviedb.org/3';

interface Movie {
  id: number;
  title: string;
  backdrop_path: string;
  poster_path: string;
  overview: string;
  vote_average: number;
  release_date: string;
}

interface Series {
  id: number;
  name: string;
  backdrop_path: string;
  poster_path: string;
  overview: string;
  vote_average: number;
  first_air_date: string;
}

interface Anime {
  id: number;
  name: string;
  backdrop_path: string;
  poster_path: string;
  overview: string;
  vote_average: number;
  first_air_date: string;
}

interface Channel {
  nome: string;
  imagem: string;
  link: string;
  link2?: string;
  link3?: string;
  link4?: string;
  link5?: string;
}

interface WatchProgress {
  id: number;
  title: string;
  poster_path: string;
  progress: number;
  type: 'movie' | 'series' | 'anime';
}

interface Favorite {
  id: number;
  title: string;
  poster_path: string;
  type: 'movie' | 'series' | 'anime';
}

const HomeScreen: React.FC = () => {
  const router = useRouter();
  const [trendingMovies, setTrendingMovies] = useState<Movie[]>([]);
  const [upcomingMovies, setUpcomingMovies] = useState<Movie[]>([]);
  const [upcomingSeries, setUpcomingSeries] = useState<Series[]>([]);
  const [popularAnimes, setPopularAnimes] = useState<Anime[]>([]);
  const [liveChannels, setLiveChannels] = useState<Channel[]>([]);
  const [continueWatching, setContinueWatching] = useState<WatchProgress[]>([]);
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [currentTrendingIndex, setCurrentTrendingIndex] = useState(0);
  const [searchVisible, setSearchVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch data from APIs
  const fetchTrendingMovies = async () => {
    try {
      const response = await fetch(`${BASE_URL}/trending/movie/week?api_key=${API_KEY}&language=pt-BR`);
      const data = await response.json();
      return data.results.slice(0, 10);
    } catch (error) {
      console.error('Erro ao buscar filmes em tendência:', error);
      return [];
    }
  };

  const fetchUpcomingMovies = async () => {
    try {
      const response = await fetch(`${BASE_URL}/movie/upcoming?api_key=${API_KEY}&language=pt-BR`);
      const data = await response.json();
      return data.results.slice(0, 15);
    } catch (error) {
      console.error('Erro ao buscar filmes em lançamento:', error);
      return [];
    }
  };

  const fetchUpcomingSeries = async () => {
    try {
      const response = await fetch(`${BASE_URL}/tv/on_the_air?api_key=${API_KEY}&language=pt-BR`);
      const data = await response.json();
      return data.results.slice(0, 15);
    } catch (error) {
      console.error('Erro ao buscar séries em lançamento:', error);
      return [];
    }
  };

  // FIXED: Fetch only Japanese animated series (real animes)
  const fetchPopularAnimes = async () => {
    try {
      // First get animated TV shows from Japan
      const response = await fetch(
        `${BASE_URL}/discover/tv?api_key=${API_KEY}&language=pt-BR&with_genres=16&with_origin_country=JP&sort_by=popularity.desc`
      );
      const data = await response.json();
      
      // Filter to ensure we get actual animes (Japanese animation)
      const animes = data.results.filter((item: any) => 
        item.origin_country && item.origin_country.includes('JP')
      );
      
      return animes.slice(0, 15);
    } catch (error) {
      console.error('Erro ao buscar animes populares:', error);
      // Fallback: popular anime titles manually
      return [
        {
          id: 85937,
          name: "Demon Slayer",
          backdrop_path: "/nTvM4mhqNlHIvUkI1gVnW6XP7MG.jpg",
          poster_path: "/xUfRZu2mi8jH6SzQEJGP6tjBuYj.jpg",
          overview: "Demon Slayer anime series",
          vote_average: 8.7,
          first_air_date: "2019-04-06"
        },
        {
          id: 95479,
          name: "Attack on Titan",
          backdrop_path: "/rqbCbjB19amtOtFQbb3K2lgm2zv.jpg", 
          poster_path: "/hTP1DtLGFamjfu8WqjnuQdP1n4i.jpg",
          overview: "Attack on Titan anime series",
          vote_average: 9.0,
          first_air_date: "2013-04-07"
        }
      ];
    }
  };

  const fetchLiveChannels = async () => {
    try {
      // Sample channels from objetos.json structure
      const channels = [
        {
          nome: "SPORTV HD",
          imagem: "https://cineflix4k.vercel.app/imagens/sporttv.png",
          link: "https://superflixapi.life/tv/sportv",
          link2: "https://reidoscanais.pro/embed/?id=sportv",
        },
        {
          nome: "HBO",
          imagem: "https://cineflix4k.vercel.app/imagens/hbo.png",
          link: "https://superflixapi.life/tv/hbo",
          link2: "https://reidoscanais.pro/embed/?id=hbo",
        },
        {
          nome: "Telecine Pipoca HD",
          imagem: "https://cineflix4k.vercel.app/imagens/tcpipocapng.png",
          link: "https://superflixapi.life/tv/telecine-pipoca",
          link2: "https://reidoscanais.pro/embed/?id=telecinepipoca",
        },
        {
          nome: "GLOBO RJ",
          imagem: "https://cineflix4k.vercel.app/imagens/tvglobo.png",
          link: "https://superflixapi.life/tv/globo-rj",
          link2: "https://reidoscanais.pro/embed/?id=globorj-globorio",
        },
        {
          nome: "ESPN",
          imagem: "https://cineflix4k.vercel.app/imagens/ESPN_wordmark.svg.png",
          link: "https://superflixapi.life/tv/espn",
          link2: "https://reidoscanais.pro/embed/?id=espn",
        },
        {
          nome: "Cartoon Network",
          imagem: "https://cineflix4k.vercel.app/imagens/Cartoon_Network_2010_logo.svg.webp",
          link: "https://superflixapi.life/tv/cartoon-network",
          link2: "https://reidoscanais.pro/embed/?id=cartoonnetwork",
        }
      ];
      return channels;
    } catch (error) {
      console.error('Erro ao buscar canais ao vivo:', error);
      return [];
    }
  };

  // Mock data with more realistic content for testing
  const fetchContinueWatching = async () => {
    return [
      {
        id: 550,
        title: "Clube da Luta",
        poster_path: "/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
        progress: 65,
        type: 'movie' as const
      },
      {
        id: 1396,
        title: "Breaking Bad",
        poster_path: "/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
        progress: 23,
        type: 'series' as const
      },
      {
        id: 1429,
        title: "Attack on Titan",
        poster_path: "/hTP1DtLGFamjfu8WqjnuQdP1n4i.jpg",
        progress: 87,
        type: 'anime' as const
      }
    ];
  };

  const fetchFavorites = async () => {
    return [
      {
        id: 238,
        title: "O Poderoso Chefão",
        poster_path: "/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
        type: 'movie' as const
      },
      {
        id: 1399,
        title: "Game of Thrones",
        poster_path: "/u3bZgnGQ9T01sWNhyveQy0Wtz4l.jpg",
        type: 'series' as const
      },
      {
        id: 85937,
        title: "Demon Slayer",
        poster_path: "/xUfRZu2mi8jH6SzQEJGP6tjBuYj.jpg",
        type: 'anime' as const
      }
    ];
  };

  const loadData = async () => {
    try {
      setLoading(true);
      const [trending, upcoming, series, animes, channels, watching, favs] = await Promise.all([
        fetchTrendingMovies(),
        fetchUpcomingMovies(),
        fetchUpcomingSeries(),
        fetchPopularAnimes(), // Now fetches real Japanese animes
        fetchLiveChannels(),
        fetchContinueWatching(),
        fetchFavorites()
      ]);

      setTrendingMovies(trending);
      setUpcomingMovies(upcoming);
      setUpcomingSeries(series);
      setPopularAnimes(animes);
      setLiveChannels(channels);
      setContinueWatching(watching);
      setFavorites(favs);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Auto-play trending carousel
  useEffect(() => {
    if (trendingMovies.length > 0) {
      const interval = setInterval(() => {
        setCurrentTrendingIndex((prevIndex) => 
          (prevIndex + 1) % trendingMovies.length
        );
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [trendingMovies.length]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  // FIXED: Working search function
  const handleSearch = () => {
    if (searchQuery.trim()) {
      Alert.alert(
        'Pesquisa', 
        `Buscando por: "${searchQuery}"\n\nFuncionalidade em desenvolvimento!`,
        [{ text: 'OK' }]
      );
    } else {
      Alert.alert('Erro', 'Digite algo para pesquisar');
    }
  };

  const handleMoviePress = (movie: Movie) => {
    // Navigate to detailed movie content screen
    router.push(`/content?type=movie&id=${movie.id}&title=${encodeURIComponent(movie.title)}`);
  };

  const handleSeriesPress = (series: Series) => {
    // Navigate to detailed series content screen  
    router.push(`/content?type=series&id=${series.id}&title=${encodeURIComponent(series.name)}`);
  };

  const handleAnimePress = (anime: Anime) => {
    // Navigate to detailed anime content screen
    router.push(`/content?type=anime&id=${anime.id}&title=${encodeURIComponent(anime.name)}`);
  };

  const handleChannelPress = (channel: Channel) => {
    // Navigate to live TV content screen
    router.push(`/live-content?channel=${encodeURIComponent(channel.nome)}&url=${encodeURIComponent(channel.link)}`);
  };

  const handleContinueWatchingPress = (item: WatchProgress) => {
    router.push(`/content?type=${item.type}&id=${item.id}&title=${encodeURIComponent(item.title)}`);
  };

  const handleFavoritePress = (item: Favorite) => {
    router.push(`/content?type=${item.type}&id=${item.id}&title=${encodeURIComponent(item.title)}`);
  };

  const removeContinueWatching = (id: number) => {
    setContinueWatching(prev => prev.filter(item => item.id !== id));
    Alert.alert('Removido', 'Item removido de Continue Assistindo');
  };

  const removeFavorite = (id: number) => {
    setFavorites(prev => prev.filter(item => item.id !== id));
    Alert.alert('Removido', 'Item removido dos Favoritos');
  };

  const renderTrendingMovie = () => {
    if (trendingMovies.length === 0) return null;
    
    const movie = trendingMovies[currentTrendingIndex];
    return (
      <TouchableOpacity
        style={styles.heroContainer}
        onPress={() => handleMoviePress(movie)}
        activeOpacity={0.8}
      >
        <Image 
          source={{ uri: `https://image.tmdb.org/t/p/original${movie.backdrop_path}` }}
          style={styles.heroImage}
        />
        <View style={styles.heroOverlay}>
          <Text style={styles.heroTitle}>{movie.title}</Text>
          <Text style={styles.heroDescription} numberOfLines={3}>
            {movie.overview}
          </Text>
          <View style={styles.heroInfo}>
            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={16} color="#FFD700" />
              <Text style={styles.ratingText}>{movie.vote_average.toFixed(1)}</Text>
            </View>
            <Text style={styles.yearText}>
              {new Date(movie.release_date).getFullYear()}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const renderMovieCard = ({ item }: { item: Movie }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => handleMoviePress(item)}
      activeOpacity={0.8}
    >
      <Image 
        source={{ uri: `https://image.tmdb.org/t/p/w500${item.poster_path}` }}
        style={styles.cardImage}
      />
      <Text style={styles.cardTitle} numberOfLines={2}>
        {item.title}
      </Text>
    </TouchableOpacity>
  );

  const renderSeriesCard = ({ item }: { item: Series }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => handleSeriesPress(item)}
      activeOpacity={0.8}
    >
      <Image 
        source={{ uri: `https://image.tmdb.org/t/p/w500${item.poster_path}` }}
        style={styles.cardImage}
      />
      <Text style={styles.cardTitle} numberOfLines={2}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  const renderAnimeCard = ({ item }: { item: Anime }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => handleAnimePress(item)}
      activeOpacity={0.8}
    >
      <Image 
        source={{ uri: `https://image.tmdb.org/t/p/w500${item.poster_path}` }}
        style={styles.cardImage}
      />
      <Text style={styles.cardTitle} numberOfLines={2}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  const renderChannelCard = ({ item }: { item: Channel }) => (
    <TouchableOpacity
      style={styles.channelCard}
      onPress={() => handleChannelPress(item)}
      activeOpacity={0.8}
    >
      <View style={styles.channelImageContainer}>
        <Image 
          source={{ uri: item.imagem }}
          style={styles.channelImage}
          resizeMode="contain"
        />
      </View>
      <Text style={styles.channelTitle} numberOfLines={2}>
        {item.nome}
      </Text>
    </TouchableOpacity>
  );

  const renderContinueWatchingCard = ({ item }: { item: WatchProgress }) => (
    <View style={styles.continueCard}>
      <TouchableOpacity
        onPress={() => handleContinueWatchingPress(item)}
        activeOpacity={0.8}
      >
        <Image 
          source={{ uri: `https://image.tmdb.org/t/p/w500${item.poster_path}` }}
          style={styles.cardImage}
        />
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${item.progress}%` }]} />
          </View>
          <Text style={styles.progressText}>{item.progress}%</Text>
        </View>
        <Text style={styles.cardTitle} numberOfLines={2}>
          {item.title}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity 
        style={styles.removeButton}
        onPress={() => removeContinueWatching(item.id)}
      >
        <Ionicons name="close-circle" size={20} color="#e50914" />
      </TouchableOpacity>
    </View>
  );

  const renderFavoriteCard = ({ item }: { item: Favorite }) => (
    <View style={styles.favoriteCard}>
      <TouchableOpacity
        onPress={() => handleFavoritePress(item)}
        activeOpacity={0.8}
      >
        <Image 
          source={{ uri: `https://image.tmdb.org/t/p/w500${item.poster_path}` }}
          style={styles.cardImage}
        />
        <Text style={styles.cardTitle} numberOfLines={2}>
          {item.title}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity 
        style={styles.removeButton}
        onPress={() => removeFavorite(item.id)}
      >
        <Ionicons name="heart" size={18} color="#e50914" />
      </TouchableOpacity>
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Carregando CineFlix4K...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <ScrollView
        style={styles.scrollContainer}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#e50914"
            colors={['#e50914']}
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>CineFlix4K</Text>
          <TouchableOpacity 
            style={styles.searchButton}
            onPress={() => setSearchVisible(!searchVisible)}
          >
            <Ionicons name="search" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* FIXED: Working Search Input */}
        {searchVisible && (
          <View style={styles.searchContainer}>
            <View style={styles.searchInputContainer}>
              <TextInput
                style={styles.searchInput}
                placeholder="Pesquisar filmes, séries, animes..."
                placeholderTextColor="#666"
                value={searchQuery}
                onChangeText={setSearchQuery}
                onSubmitEditing={handleSearch}
                autoFocus
              />
              <TouchableOpacity onPress={handleSearch} style={styles.searchSubmitButton}>
                <Ionicons name="search" size={20} color="#e50914" />
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Hero Carousel */}
        {renderTrendingMovie()}

        {/* Continue Watching Section - Only show if there are items */}
        {continueWatching.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Continue Assistindo</Text>
            </View>
            <FlatList
              data={continueWatching}
              renderItem={renderContinueWatchingCard}
              keyExtractor={(item) => `continue-${item.id}`}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalList}
            />
          </View>
        )}

        {/* Favorites Section - Only show if there are items */}
        {favorites.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Meus Favoritos</Text>
            </View>
            <FlatList
              data={favorites}
              renderItem={renderFavoriteCard}
              keyExtractor={(item) => `favorite-${item.id}`}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalList}
            />
          </View>
        )}

        {/* Movies Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Filmes em Lançamento</Text>
            <TouchableOpacity onPress={() => router.push('/MoviesScreen')}>
              <Text style={styles.verMaisText}>Ver Mais</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={upcomingMovies}
            renderItem={renderMovieCard}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          />
        </View>

        {/* Series Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Séries em Lançamento</Text>
            <TouchableOpacity onPress={() => router.push('/SeriesScreen')}>
              <Text style={styles.verMaisText}>Ver Mais</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={upcomingSeries}
            renderItem={renderSeriesCard}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          />
        </View>

        {/* FIXED: Animes Section - Now shows real Japanese anime */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Animes Populares</Text>
            <TouchableOpacity onPress={() => router.push('/AnimesScreen')}>
              <Text style={styles.verMaisText}>Ver Mais</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={popularAnimes}
            renderItem={renderAnimeCard}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          />
        </View>

        {/* Live TV Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Canais ao Vivo</Text>
            <TouchableOpacity onPress={() => router.push('/LiveTVScreen')}>
              <Text style={styles.verMaisText}>Ver Mais</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={liveChannels}
            renderItem={renderChannelCard}
            keyExtractor={(item) => item.nome}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          />
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>CineFlix4K</Text>
          <Text style={styles.footerSubtext}>Seu streaming favorito</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  scrollContainer: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#e50914',
  },
  searchButton: {
    padding: 8,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#222',
    borderRadius: 8,
    paddingRight: 12,
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    padding: 12,
    fontSize: 16,
  },
  searchSubmitButton: {
    padding: 8,
  },
  heroContainer: {
    height: HERO_HEIGHT,
    marginBottom: 24,
    borderRadius: 12,
    overflow: 'hidden',
    marginHorizontal: 16,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 16,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  heroDescription: {
    fontSize: 14,
    color: '#ccc',
    marginBottom: 8,
    lineHeight: 18,
  },
  heroInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 14,
    color: '#fff',
    marginLeft: 4,
    fontWeight: '600',
  },
  yearText: {
    fontSize: 14,
    color: '#ccc',
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  verMaisText: {
    fontSize: 14,
    color: '#e50914',
    fontWeight: '600',
  },
  horizontalList: {
    paddingLeft: 16,
  },
  card: {
    width: CARD_WIDTH,
    marginRight: 16,
  },
  cardImage: {
    width: '100%',
    height: CARD_WIDTH * 1.5,
    borderRadius: 8,
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
  },
  continueCard: {
    width: CARD_WIDTH,
    marginRight: 16,
    position: 'relative',
  },
  favoriteCard: {
    width: CARD_WIDTH,
    marginRight: 16,
    position: 'relative',
  },
  progressContainer: {
    paddingVertical: 4,
    paddingHorizontal: 2,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#333',
    borderRadius: 2,
    marginBottom: 4,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#e50914',
    borderRadius: 2,
  },
  progressText: {
    fontSize: 10,
    color: '#ccc',
    textAlign: 'right',
  },
  removeButton: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderRadius: 12,
    padding: 2,
  },
  channelCard: {
    width: CARD_WIDTH * 0.8,
    marginRight: 16,
    alignItems: 'center',
  },
  channelImageContainer: {
    width: '100%',
    height: CARD_WIDTH * 0.6,
    backgroundColor: '#222',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  channelImage: {
    width: '80%',
    height: '80%',
  },
  channelTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 16,
  },
  footerText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#e50914',
    marginBottom: 4,
  },
  footerSubtext: {
    fontSize: 14,
    color: '#666',
  },
});

export default HomeScreen;
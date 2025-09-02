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
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 64) / 2;
const HERO_HEIGHT = 220;

// TMDB API Configuration
const API_KEY = 'c5c8e6e09d68c0e14442d88242f42487';
const BASE_URL = 'https://api.themoviedb.org/3';

// Genre mappings (TMDB genre IDs)
const GENRES = {
  28: { name: 'Ação', id: 28 },
  35: { name: 'Comédia', id: 35 },
  18: { name: 'Drama', id: 18 },
  27: { name: 'Terror', id: 27 },
  53: { name: 'Suspense', id: 53 },
  878: { name: 'Ficção Científica', id: 878 },
  12: { name: 'Aventura', id: 12 },
  16: { name: 'Animação', id: 16 },
  80: { name: 'Crime', id: 80 },
  10749: { name: 'Romance', id: 10749 },
};

interface Movie {
  id: number;
  title: string;
  backdrop_path: string;
  poster_path: string;
  overview: string;
  vote_average: number;
  release_date: string;
  genre_ids: number[];
}

interface GenreSection {
  genre: typeof GENRES[keyof typeof GENRES];
  movies: Movie[];
}

const MoviesScreen: React.FC = () => {
  const router = useRouter();
  const [trendingMovies, setTrendingMovies] = useState<Movie[]>([]);
  const [genreSections, setGenreSections] = useState<GenreSection[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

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

  const fetchMoviesByGenre = async (genreId: number) => {
    try {
      const response = await fetch(
        `${BASE_URL}/discover/movie?api_key=${API_KEY}&language=pt-BR&with_genres=${genreId}&sort_by=popularity.desc`
      );
      const data = await response.json();
      return data.results.slice(0, 20); // 20 movies per genre
    } catch (error) {
      console.error(`Erro ao buscar filmes do gênero ${genreId}:`, error);
      return [];
    }
  };

  const loadMovies = async () => {
    try {
      setLoading(true);
      
      // Fetch trending movies for featured section
      const trending = await fetchTrendingMovies();
      setTrendingMovies(trending);

      // Fetch movies by genre
      const genrePromises = Object.values(GENRES).map(async (genre) => {
        const movies = await fetchMoviesByGenre(genre.id);
        return { genre, movies };
      });

      const genreResults = await Promise.all(genrePromises);
      setGenreSections(genreResults.filter(section => section.movies.length > 0));
      
    } catch (error) {
      console.error('Erro ao carregar filmes:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMovies();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadMovies();
    setRefreshing(false);
  };

  const handleMoviePress = (movie: Movie) => {
    router.push(`/player?title=${encodeURIComponent(movie.title)}&url=${encodeURIComponent('https://superflixapi.life/filme/' + movie.id)}`);
  };

  const handleVerMaisPress = (genreId: number, genreName: string) => {
    // Navigate to full genre list (will implement later)
    console.log(`Ver mais filmes de ${genreName}`);
  };

  const renderMovieCard = ({ item }: { item: Movie }) => (
    <TouchableOpacity
      style={styles.movieCard}
      onPress={() => handleMoviePress(item)}
      activeOpacity={0.8}
    >
      <View style={styles.imageContainer}>
        <Image 
          source={{ uri: `https://image.tmdb.org/t/p/w500${item.poster_path}` }}
          style={styles.movieImage} 
        />
      </View>
      <Text style={styles.movieTitle} numberOfLines={2}>
        {item.title}
      </Text>
      <View style={styles.movieInfo}>
        <Text style={styles.movieYear}>
          {new Date(item.release_date).getFullYear()}
        </Text>
        <View style={styles.ratingContainer}>
          <Ionicons name="star" size={14} color="#FFD700" />
          <Text style={styles.ratingText}>{item.vote_average.toFixed(1)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderFeaturedMovie = ({ item }: { item: Movie }) => (
    <TouchableOpacity
      style={styles.featuredCard}
      onPress={() => handleMoviePress(item)}
      activeOpacity={0.8}
    >
      <Image 
        source={{ uri: `https://image.tmdb.org/t/p/original${item.backdrop_path}` }}
        style={styles.featuredImage} 
      />
      <View style={styles.featuredOverlay}>
        <Text style={styles.featuredTitle}>{item.title}</Text>
        <View style={styles.featuredInfo}>
          <Text style={styles.featuredYear}>
            {new Date(item.release_date).getFullYear()}
          </Text>
          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={16} color="#FFD700" />
            <Text style={styles.ratingText}>{item.vote_average.toFixed(1)}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderGenreSection = ({ item }: { item: GenreSection }) => (
    <View style={styles.genreSection}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{item.genre.name}</Text>
        <TouchableOpacity onPress={() => handleVerMaisPress(item.genre.id, item.genre.name)}>
          <Text style={styles.verMaisText}>Ver Mais</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={item.movies.slice(0, 15)} // Show 15 movies in horizontal scroll
        renderItem={renderMovieCard}
        keyExtractor={(movie) => `${item.genre.id}-${movie.id}`}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontalList}
      />
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Carregando filmes...</Text>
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
          <Text style={styles.headerTitle}>Filmes</Text>
          <TouchableOpacity style={styles.searchButton}>
            <Ionicons name="search" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Featured Movies Carousel */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Destaques da Semana</Text>
          <FlatList
            data={trendingMovies}
            renderItem={renderFeaturedMovie}
            keyExtractor={item => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.featuredList}
          />
        </View>

        {/* Genre Sections */}
        <FlatList
          data={genreSections}
          renderItem={renderGenreSection}
          keyExtractor={item => item.genre.id.toString()}
          scrollEnabled={false}
        />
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
    fontSize: 16,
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
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  verMaisText: {
    fontSize: 14,
    color: '#e50914',
    fontWeight: '600',
  },
  featuredList: {
    paddingHorizontal: 16,
  },
  featuredCard: {
    width: width * 0.85,
    height: HERO_HEIGHT,
    marginRight: 16,
    borderRadius: 12,
    overflow: 'hidden',
  },
  featuredImage: {
    width: '100%',
    height: '100%',
  },
  featuredOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 16,
  },
  featuredTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  featuredInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  featuredYear: {
    fontSize: 14,
    color: '#ccc',
  },
  genreSection: {
    marginBottom: 32,
  },
  horizontalList: {
    paddingHorizontal: 16,
  },
  movieCard: {
    width: CARD_WIDTH,
    marginRight: 16,
  },
  imageContainer: {
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 8,
  },
  movieImage: {
    width: '100%',
    height: CARD_WIDTH * 1.5,
  },
  movieTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
    textAlign: 'center',
  },
  movieInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  movieYear: {
    fontSize: 12,
    color: '#999',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 12,
    color: '#ccc',
    marginLeft: 4,
  },
});

export default MoviesScreen;
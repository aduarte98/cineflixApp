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
const CARD_WIDTH = (width - 64) / 2; // Increased spacing between cards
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

const MoviesScreen: React.FC = () => {
  const router = useRouter();
  const [trendingMovies, setTrendingMovies] = useState<Movie[]>([]);
  const [upcomingMovies, setUpcomingMovies] = useState<Movie[]>([]);
  const [popularMovies, setPopularMovies] = useState<Movie[]>([]);
  const [topRatedMovies, setTopRatedMovies] = useState<Movie[]>([]);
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

  const fetchUpcomingMovies = async () => {
    try {
      const response = await fetch(`${BASE_URL}/movie/upcoming?api_key=${API_KEY}&language=pt-BR`);
      const data = await response.json();
      return data.results;
    } catch (error) {
      console.error('Erro ao buscar filmes em lançamento:', error);
      return [];
    }
  };

  const fetchPopularMovies = async () => {
    try {
      const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=pt-BR`);
      const data = await response.json();
      return data.results;
    } catch (error) {
      console.error('Erro ao buscar filmes populares:', error);
      return [];
    }
  };

  const fetchTopRatedMovies = async () => {
    try {
      const response = await fetch(`${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=pt-BR`);
      const data = await response.json();
      return data.results;
    } catch (error) {
      console.error('Erro ao buscar filmes mais bem avaliados:', error);
      return [];
    }
  };

  const loadMovies = async () => {
    try {
      setLoading(true);
      const [trending, upcoming, popular, topRated] = await Promise.all([
        fetchTrendingMovies(),
        fetchUpcomingMovies(),
        fetchPopularMovies(),
        fetchTopRatedMovies()
      ]);

      setTrendingMovies(trending);
      setUpcomingMovies(upcoming);
      setPopularMovies(popular);
      setTopRatedMovies(topRated);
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
          <Text style={styles.sectionTitle}>Em Destaque</Text>
          <FlatList
            data={trendingMovies}
            renderItem={renderFeaturedMovie}
            keyExtractor={item => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.featuredList}
          />
        </View>

        {/* Upcoming Movies Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Filmes em Lançamento</Text>
          <FlatList
            data={upcomingMovies}
            renderItem={renderMovieCard}
            keyExtractor={item => item.id.toString()}
            numColumns={2}
            scrollEnabled={false}
            contentContainerStyle={styles.moviesGrid}
            columnWrapperStyle={styles.row}
          />
        </View>

        {/* Popular Movies */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Filmes Populares</Text>
          <FlatList
            data={popularMovies}
            renderItem={renderMovieCard}
            keyExtractor={item => item.id.toString()}
            numColumns={2}
            scrollEnabled={false}
            contentContainerStyle={styles.moviesGrid}
            columnWrapperStyle={styles.row}
          />
        </View>

        {/* Top Rated Movies */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Mais Bem Avaliados</Text>
          <FlatList
            data={topRatedMovies}
            renderItem={renderMovieCard}
            keyExtractor={item => item.id.toString()}
            numColumns={2}
            scrollEnabled={false}
            contentContainerStyle={styles.moviesGrid}
            columnWrapperStyle={styles.row}
          />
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
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
    paddingHorizontal: 16,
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
  moviesGrid: {
    paddingHorizontal: 16,
  },
  row: {
    justifyContent: 'space-between',
  },
  movieCard: {
    width: CARD_WIDTH,
    marginBottom: 24, // Increased spacing between rows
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
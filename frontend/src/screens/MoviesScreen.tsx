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

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;
const HERO_HEIGHT = 220;

interface Movie {
  id: string;
  title: string;
  image: string;
  year?: string;
  rating?: number;
  isFavorite?: boolean;
}

const MoviesScreen: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [featuredMovies, setFeaturedMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Dados mockados baseados no seu site
  const mockFeaturedMovies: Movie[] = [
    {
      id: '1',
      title: 'Invocação do Mal 4: O Último Ritual',
      image: 'https://image.tmdb.org/t/p/original/9DYFYhmbXRGsMhfUgXM3VSP9uLX.jpg',
      year: '2024',
      rating: 4.2,
    },
    {
      id: '2',
      title: 'Superman',
      image: 'https://image.tmdb.org/t/p/original/eU7IfdWq8KQy0oNd4kKXS0QUR08.jpg',
      year: '2025',
      rating: 4.5,
    },
    {
      id: '3',
      title: 'Missão: Impossível - O Acerto Final',
      image: 'https://image.tmdb.org/t/p/original/538U9snNc2fpnOmYXAPUh3zn31H.jpg',
      year: '2024',
      rating: 4.7,
    },
  ];

  const mockMovies: Movie[] = [
    {
      id: '4',
      title: 'Animais Perigosos',
      image: 'https://image.tmdb.org/t/p/original/eNSUknQqzTXWE5EeT8ZnVccEPR0.jpg',
      year: '2024',
      rating: 3.8,
    },
    {
      id: '5',
      title: 'Família à Prova de Balas',
      image: 'https://image.tmdb.org/t/p/original/1KwliRKTw61fRGmbG4Sf8eWOHP.jpg',
      year: '2024',
      rating: 4.1,
    },
    {
      id: '6',
      title: 'Toy Story: Um Mundo de Aventuras',
      image: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
      year: '2024',
      rating: 4.3,
    },
    {
      id: '7',
      title: 'O Poderoso Chefão',
      image: 'https://image.tmdb.org/t/p/original/htuuuEwAvDVECMpb0ltLLyZyDDt.jpg',
      year: '1972',
      rating: 4.9,
    },
    {
      id: '8',
      title: 'Como Treinar o Seu Dragão',
      image: 'https://image.tmdb.org/t/p/original/qEFTuoFIAwrnVn7IsvE8RVt2TK3.jpg',
      year: '2025',
      rating: 4.4,
    },
    {
      id: '9',
      title: 'Uma Sexta-Feira Mais Louca Ainda',
      image: 'https://image.tmdb.org/t/p/original/dcLV5rEXuQRW0ZlB7IMLArHMyWh.jpg',
      year: '2024',
      rating: 3.9,
    },
  ];

  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = async () => {
    try {
      setLoading(true);
      // Simular carregamento da API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setFeaturedMovies(mockFeaturedMovies);
      setMovies(mockMovies);
    } catch (error) {
      console.error('Erro ao carregar filmes:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadMovies();
    setRefreshing(false);
  };

  const handleMoviePress = (movie: Movie) => {
    console.log('Filme selecionado:', movie.title);
    // TODO: Navegar para tela do player
  };

  const toggleFavorite = (movieId: string) => {
    setMovies(prevMovies =>
      prevMovies.map(movie =>
        movie.id === movieId
          ? { ...movie, isFavorite: !movie.isFavorite }
          : movie
      )
    );
  };

  const renderFeaturedMovie = ({ item }: { item: Movie }) => (
    <TouchableOpacity
      style={styles.featuredCard}
      onPress={() => handleMoviePress(item)}
      activeOpacity={0.8}
    >
      <Image source={{ uri: item.image }} style={styles.featuredImage} />
      <View style={styles.featuredOverlay}>
        <Text style={styles.featuredTitle}>{item.title}</Text>
        <View style={styles.featuredInfo}>
          <Text style={styles.featuredYear}>{item.year}</Text>
          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={16} color="#FFD700" />
            <Text style={styles.ratingText}>{item.rating}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderMovieCard = ({ item }: { item: Movie }) => (
    <TouchableOpacity
      style={styles.movieCard}
      onPress={() => handleMoviePress(item)}
      activeOpacity={0.8}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.image }} style={styles.movieImage} />
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={() => toggleFavorite(item.id)}
        >
          <Ionicons
            name={item.isFavorite ? 'heart' : 'heart-outline'}
            size={20}
            color={item.isFavorite ? '#e50914' : '#fff'}
          />
        </TouchableOpacity>
      </View>
      <Text style={styles.movieTitle} numberOfLines={2}>
        {item.title}
      </Text>
      <View style={styles.movieInfo}>
        <Text style={styles.movieYear}>{item.year}</Text>
        <View style={styles.ratingContainer}>
          <Ionicons name="star" size={14} color="#FFD700" />
          <Text style={styles.ratingText}>{item.rating}</Text>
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
          <Text style={styles.headerTitle}>CineFlix4K</Text>
          <TouchableOpacity style={styles.searchButton}>
            <Ionicons name="search" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Featured Movies Carousel */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Em Destaque</Text>
          <FlatList
            data={featuredMovies}
            renderItem={renderFeaturedMovie}
            keyExtractor={item => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.featuredList}
          />
        </View>

        {/* Movies Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Filmes em Lançamento</Text>
          <FlatList
            data={movies}
            renderItem={renderMovieCard}
            keyExtractor={item => item.id}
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
    paddingVertical: 12,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e50914',
  },
  searchButton: {
    padding: 8,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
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
    marginBottom: 16,
  },
  imageContainer: {
    position: 'relative',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 8,
  },
  movieImage: {
    width: '100%',
    height: CARD_WIDTH * 1.5,
  },
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 16,
    padding: 6,
  },
  movieTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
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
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

interface Anime {
  id: string;
  title: string;
  image: string;
  year?: string;
  rating?: number;
  episodes?: number;
  status?: string;
  isFavorite?: boolean;
}

const AnimesScreen: React.FC = () => {
  const [animes, setAnimes] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Dados mockados baseados no seu site
  const mockAnimes: Anime[] = [
    {
      id: '1',
      title: 'Solo Leveling',
      image: 'https://image.tmdb.org/t/p/original/xMNH87maNLt9n2bMDYeI6db5VFm.jpg',
      year: '2024',
      rating: 4.8,
      episodes: 12,
      status: 'Em andamento',
    },
    {
      id: '2',
      title: 'DAN DA DAN',
      image: 'https://image.tmdb.org/t/p/original/uNTrRKIOyKYISthoeizghtXPEOK.jpg',
      year: '2024',
      rating: 4.7,
      episodes: 12,
      status: 'Em andamento',
    },
    {
      id: '3',
      title: 'Kaiju No. 8',
      image: 'https://image.tmdb.org/t/p/original/9DrORnlwnjt5SeJKcuE5sqOoIdV.jpg',
      year: '2024',
      rating: 4.6,
      episodes: 12,
      status: 'Finalizado',
    },
    {
      id: '4',
      title: 'SAKAMOTO DAYS',
      image: 'https://image.tmdb.org/t/p/original/blSthAPRbEOJBowdxppeQqNPRh9.jpg',
      year: '2025',
      rating: 4.9,
      episodes: 12,
      status: 'Em breve',
    },
    {
      id: '5',
      title: 'Demon Slayer: Castelo Infinito',
      image: 'https://image.tmdb.org/t/p/original/1RgPyOhN4DRs225BGTlHJqCudII.jpg',
      year: '2024',
      rating: 4.8,
      episodes: 8,
      status: 'Finalizado',
    },
    {
      id: '6',
      title: 'A Record of a Mortal\'s Journey to Immortality',
      image: 'https://image.tmdb.org/t/p/original/kWByUrGgS4mYyvQ2mG95gzblBOj.jpg',
      year: '2024',
      rating: 4.4,
      episodes: 12,
      status: 'Em andamento',
    },
    {
      id: '7',
      title: 'Gachiakuta',
      image: 'https://image.tmdb.org/t/p/original/mrapJp0qb6Fvo3IW9IrjCK9IgSo.jpg',
      year: '2025',
      rating: 4.5,
      episodes: 12,
      status: 'Em breve',
    },
    {
      id: '8',
      title: 'Modaete yo, Adam-kun',
      image: 'https://image.tmdb.org/t/p/original/bM4nCynOSA5oCNqLsqb1Fo56sZQ.jpg',
      year: '2024',
      rating: 3.9,
      episodes: 12,
      status: 'Em andamento',
    },
  ];

  useEffect(() => {
    loadAnimes();
  }, []);

  const loadAnimes = async () => {
    try {
      setLoading(true);
      // Simular carregamento da API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setAnimes(mockAnimes);
    } catch (error) {
      console.error('Erro ao carregar animes:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadAnimes();
    setRefreshing(false);
  };

  const handleAnimePress = (anime: Anime) => {
    console.log('Anime selecionado:', anime.title);
    // TODO: Navegar para tela do player ou lista de episódios
  };

  const toggleFavorite = (animeId: string) => {
    setAnimes(prevAnimes =>
      prevAnimes.map(anime =>
        anime.id === animeId
          ? { ...anime, isFavorite: !anime.isFavorite }
          : anime
      )
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Em andamento':
        return '#00ff41';
      case 'Finalizado':
        return '#ccc';
      case 'Em breve':
        return '#ff6b35';
      default:
        return '#ccc';
    }
  };

  const renderAnimeCard = ({ item }: { item: Anime }) => (
    <TouchableOpacity
      style={styles.animeCard}
      onPress={() => handleAnimePress(item)}
      activeOpacity={0.8}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.image }} style={styles.animeImage} />
        <View style={[styles.statusTag, { backgroundColor: getStatusColor(item.status!) }]}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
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
      <Text style={styles.animeTitle} numberOfLines={2}>
        {item.title}
      </Text>
      <View style={styles.animeInfo}>
        <Text style={styles.animeYear}>{item.year}</Text>
        <View style={styles.ratingContainer}>
          <Ionicons name="star" size={14} color="#FFD700" />
          <Text style={styles.ratingText}>{item.rating}</Text>
        </View>
      </View>
      <Text style={styles.episodeInfo}>
        {item.episodes} episódios
      </Text>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Carregando animes...</Text>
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
          <Text style={styles.headerTitle}>Animes</Text>
          <TouchableOpacity style={styles.searchButton}>
            <Ionicons name="search" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Animes Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Animes Populares</Text>
          <FlatList
            data={animes}
            renderItem={renderAnimeCard}
            keyExtractor={item => item.id}
            numColumns={2}
            scrollEnabled={false}
            contentContainerStyle={styles.animesGrid}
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
  animesGrid: {
    paddingHorizontal: 16,
  },
  row: {
    justifyContent: 'space-between',
  },
  animeCard: {
    width: CARD_WIDTH,
    marginBottom: 16,
  },
  imageContainer: {
    position: 'relative',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 8,
  },
  animeImage: {
    width: '100%',
    height: CARD_WIDTH * 1.5,
  },
  statusTag: {
    position: 'absolute',
    top: 8,
    left: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#000',
  },
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 16,
    padding: 6,
  },
  animeTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  animeInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  animeYear: {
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
  episodeInfo: {
    fontSize: 11,
    color: '#666',
  },
});

export default AnimesScreen;
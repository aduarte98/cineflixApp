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

interface Series {
  id: string;
  title: string;
  image: string;
  year?: string;
  rating?: number;
  seasons?: number;
  episodes?: number;
  isFavorite?: boolean;
}

const SeriesScreen: React.FC = () => {
  const [series, setSeries] = useState<Series[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Dados mockados baseados no seu site
  const mockSeries: Series[] = [
    {
      id: '1',
      title: 'Dexter: Ressurreição',
      image: 'https://image.tmdb.org/t/p/original/8J0SjKToFBbg8dKpocVOCsrC77C.jpg',
      year: '2024',
      rating: 4.6,
      seasons: 1,
      episodes: 10,
    },
    {
      id: '2',
      title: 'Fundação',
      image: 'https://image.tmdb.org/t/p/original/vmNj8bthBAofXgsaY6yP4bCvXko.jpg',
      year: '2021',
      rating: 4.3,
      seasons: 2,
      episodes: 20,
    },
    {
      id: '3',
      title: 'Invasão',
      image: 'https://image.tmdb.org/t/p/original/i9IEOD1Li1y89xRHKH9kiE8dt9z.jpg',
      year: '2021',
      rating: 4.1,
      seasons: 2,
      episodes: 20,
    },
    {
      id: '4',
      title: 'Wandinha',
      image: 'https://image.tmdb.org/t/p/original/qg8Gv2w0dDL8cMsG2QO2hWp58wy.jpg',
      year: '2022',
      rating: 4.5,
      seasons: 1,
      episodes: 8,
    },
    {
      id: '5',
      title: 'O Verão Que Mudou Minha Vida',
      image: 'https://image.tmdb.org/t/p/original/jCcSS9iDpKgll8Kpp7qVhSn0l1f.jpg',
      year: '2022',
      rating: 4.2,
      seasons: 2,
      episodes: 14,
    },
    {
      id: '6',
      title: 'Pacificador',
      image: 'https://image.tmdb.org/t/p/original/pj1wFbZF3gpEg7F0EreXTvZNZTG.jpg',
      year: '2022',
      rating: 4.4,
      seasons: 1,
      episodes: 8,
    },
    {
      id: '7',
      title: 'Chefe de Guerra',
      image: 'https://image.tmdb.org/t/p/original/7UWoOvJZRqGxURZZQY8MtKGgZ9L.jpg',
      year: '2024',
      rating: 4.0,
      seasons: 1,
      episodes: 6,
    },
    {
      id: '8',
      title: 'A Lista Terminal: Lobo Negro',
      image: 'https://image.tmdb.org/t/p/original/yQw23xxmVBFVHPCF6V68TAIIfno.jpg',
      year: '2024',
      rating: 4.3,
      seasons: 1,
      episodes: 8,
    },
  ];

  useEffect(() => {
    loadSeries();
  }, []);

  const loadSeries = async () => {
    try {
      setLoading(true);
      // Simular carregamento da API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSeries(mockSeries);
    } catch (error) {
      console.error('Erro ao carregar séries:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadSeries();
    setRefreshing(false);
  };

  const handleSeriesPress = (series: Series) => {
    console.log('Série selecionada:', series.title);
    // TODO: Navegar para tela do player ou lista de episódios
  };

  const toggleFavorite = (seriesId: string) => {
    setSeries(prevSeries =>
      prevSeries.map(series =>
        series.id === seriesId
          ? { ...series, isFavorite: !series.isFavorite }
          : series
      )
    );
  };

  const renderSeriesCard = ({ item }: { item: Series }) => (
    <TouchableOpacity
      style={styles.seriesCard}
      onPress={() => handleSeriesPress(item)}
      activeOpacity={0.8}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.image }} style={styles.seriesImage} />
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
      <Text style={styles.seriesTitle} numberOfLines={2}>
        {item.title}
      </Text>
      <View style={styles.seriesInfo}>
        <Text style={styles.seriesYear}>{item.year}</Text>
        <View style={styles.ratingContainer}>
          <Ionicons name="star" size={14} color="#FFD700" />
          <Text style={styles.ratingText}>{item.rating}</Text>
        </View>
      </View>
      <Text style={styles.episodeInfo}>
        {item.seasons} temporada{item.seasons! > 1 ? 's' : ''} • {item.episodes} episódios
      </Text>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Carregando séries...</Text>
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
          <Text style={styles.headerTitle}>Séries</Text>
          <TouchableOpacity style={styles.searchButton}>
            <Ionicons name="search" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Series Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Séries em Lançamento</Text>
          <FlatList
            data={series}
            renderItem={renderSeriesCard}
            keyExtractor={item => item.id}
            numColumns={2}
            scrollEnabled={false}
            contentContainerStyle={styles.seriesGrid}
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
  seriesGrid: {
    paddingHorizontal: 16,
  },
  row: {
    justifyContent: 'space-between',
  },
  seriesCard: {
    width: CARD_WIDTH,
    marginBottom: 16,
  },
  imageContainer: {
    position: 'relative',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 8,
  },
  seriesImage: {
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
  seriesTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  seriesInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  seriesYear: {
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

export default SeriesScreen;
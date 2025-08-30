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
const CARD_WIDTH = (width - 48) / 3;

interface Channel {
  id: string;
  name: string;
  logo: string;
  category: string;
  isLive?: boolean;
  quality?: string;
  isFavorite?: boolean;
}

const LiveTVScreen: React.FC = () => {
  const [channels, setChannels] = useState<Channel[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const categories = ['Todos', 'Esportes', 'Telecine', 'HBO', 'Globo', 'Premium', 'Infantil'];

  // Dados mockados baseados no seu site
  const mockChannels: Channel[] = [
    // Esportes
    {
      id: '1',
      name: 'SPORTV HD',
      logo: 'https://cineflix4k.vercel.app/imagens/sporttv.png',
      category: 'Esportes',
      isLive: true,
      quality: 'HD',
    },
    {
      id: '2',
      name: 'ESPN',
      logo: 'https://cineflix4k.vercel.app/imagens/ESPN_wordmark.svg.png',
      category: 'Esportes',
      isLive: true,
      quality: 'HD',
    },
    {
      id: '3',
      name: 'PREMIERE 2',
      logo: 'https://cineflix4k.vercel.app/imagens/premiere.png',
      category: 'Esportes',
      isLive: true,
      quality: 'HD',
    },
    {
      id: '4',
      name: 'COMBATE',
      logo: 'https://cineflix4k.vercel.app/imagens/combate.png',
      category: 'Esportes',
      isLive: true,
      quality: 'HD',
    },
    
    // Telecine
    {
      id: '5',
      name: 'Telecine Pipoca HD',
      logo: 'https://cineflix4k.vercel.app/imagens/tcpipocapng.png',
      category: 'Telecine',
      isLive: true,
      quality: 'HD',
    },
    {
      id: '6',
      name: 'Telecine Action HD',
      logo: 'https://cineflix4k.vercel.app/imagens/tcactionpng.png',
      category: 'Telecine',
      isLive: true,
      quality: 'HD',
    },
    {
      id: '7',
      name: 'Telecine Premium HD',
      logo: 'https://cineflix4k.vercel.app/imagens/tcpremiumpng.png',
      category: 'Telecine',
      isLive: true,
      quality: 'HD',
    },
    
    // HBO
    {
      id: '8',
      name: 'HBO',
      logo: 'https://cineflix4k.vercel.app/imagens/hbo.png',
      category: 'HBO',
      isLive: true,
      quality: 'HD',
    },
    {
      id: '9',
      name: 'HBO Family',
      logo: 'https://cineflix4k.vercel.app/imagens/hbofamily.png',
      category: 'HBO',
      isLive: true,
      quality: 'HD',
    },
    {
      id: '10',
      name: 'HBO Plus',
      logo: 'https://cineflix4k.vercel.app/imagens/hboplus.png',
      category: 'HBO',
      isLive: true,
      quality: 'HD',
    },
    
    // Globo
    {
      id: '11',
      name: 'GLOBO RJ',
      logo: 'https://cineflix4k.vercel.app/imagens/tvglobo.png',
      category: 'Globo',
      isLive: true,
      quality: 'HD',
    },
    {
      id: '12',
      name: 'SBT',
      logo: 'https://cineflix4k.vercel.app/imagens/sbt.png',
      category: 'Globo',
      isLive: true,
      quality: 'HD',
    },
    {
      id: '13',
      name: 'BAND',
      logo: 'https://cineflix4k.vercel.app/imagens/band.png',
      category: 'Globo',
      isLive: true,
      quality: 'HD',
    },
    
    // Premium
    {
      id: '14',
      name: 'Max',
      logo: 'https://cineflix4k.vercel.app/imagens/Max_logo.svg',
      category: 'Premium',
      isLive: true,
      quality: '4K',
    },
    {
      id: '15',
      name: 'Prime Video 1',
      logo: 'https://cineflix4k.vercel.app/imagens/Amazon_Prime_Video_logo.svg',
      category: 'Premium',
      isLive: true,
      quality: '4K',
    },
    {
      id: '16',
      name: 'Paramount+ 1',
      logo: 'https://cineflix4k.vercel.app/imagens/paramount-plus-logo-0.png',
      category: 'Premium',
      isLive: true,
      quality: 'HD',
    },
    
    // Infantil
    {
      id: '17',
      name: 'Cartoon Network',
      logo: 'https://cineflix4k.vercel.app/imagens/Cartoon_Network_2010_logo.svg.webp',
      category: 'Infantil',
      isLive: true,
      quality: 'HD',
    },
    {
      id: '18',
      name: 'Discovery Kids',
      logo: 'https://cineflix4k.vercel.app/imagens/discoverykids.png',
      category: 'Infantil',
      isLive: true,
      quality: 'HD',
    },
    {
      id: '19',
      name: 'GLOOB',
      logo: 'https://cineflix4k.vercel.app/imagens/gloob.png',
      category: 'Infantil',
      isLive: true,
      quality: 'HD',
    },
  ];

  useEffect(() => {
    loadChannels();
  }, []);

  const loadChannels = async () => {
    try {
      setLoading(true);
      // Simular carregamento da API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setChannels(mockChannels);
    } catch (error) {
      console.error('Erro ao carregar canais:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadChannels();
    setRefreshing(false);
  };

  const handleChannelPress = (channel: Channel) => {
    console.log('Canal selecionado:', channel.name);
    // TODO: Abrir player com o stream do canal
  };

  const toggleFavorite = (channelId: string) => {
    setChannels(prevChannels =>
      prevChannels.map(channel =>
        channel.id === channelId
          ? { ...channel, isFavorite: !channel.isFavorite }
          : channel
      )
    );
  };

  const filteredChannels = selectedCategory === 'Todos' 
    ? channels 
    : channels.filter(channel => channel.category === selectedCategory);

  const renderCategoryButton = (category: string) => (
    <TouchableOpacity
      key={category}
      style={[
        styles.categoryButton,
        selectedCategory === category && styles.selectedCategory
      ]}
      onPress={() => setSelectedCategory(category)}
    >
      <Text
        style={[
          styles.categoryText,
          selectedCategory === category && styles.selectedCategoryText
        ]}
      >
        {category}
      </Text>
    </TouchableOpacity>
  );

  const renderChannelCard = ({ item }: { item: Channel }) => (
    <TouchableOpacity
      style={styles.channelCard}
      onPress={() => handleChannelPress(item)}
      activeOpacity={0.8}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.logo }} style={styles.channelLogo} />
        {item.isLive && (
          <View style={styles.liveIndicator}>
            <Text style={styles.liveText}>AO VIVO</Text>
          </View>
        )}
        {item.quality && (
          <View style={styles.qualityBadge}>
            <Text style={styles.qualityText}>{item.quality}</Text>
          </View>
        )}
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={() => toggleFavorite(item.id)}
        >
          <Ionicons
            name={item.isFavorite ? 'heart' : 'heart-outline'}
            size={16}
            color={item.isFavorite ? '#e50914' : '#fff'}
          />
        </TouchableOpacity>
      </View>
      <Text style={styles.channelName} numberOfLines={2}>
        {item.name}
      </Text>
      <Text style={styles.channelCategory}>{item.category}</Text>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Carregando canais...</Text>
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
          <Text style={styles.headerTitle}>TV ao Vivo</Text>
          <TouchableOpacity style={styles.searchButton}>
            <Ionicons name="search" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesContainer}
          contentContainerStyle={styles.categoriesContent}
        >
          {categories.map(renderCategoryButton)}
        </ScrollView>

        {/* Channels Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {selectedCategory === 'Todos' ? 'Todos os Canais' : selectedCategory}
          </Text>
          <FlatList
            data={filteredChannels}
            renderItem={renderChannelCard}
            keyExtractor={item => item.id}
            numColumns={3}
            scrollEnabled={false}
            contentContainerStyle={styles.channelsGrid}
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
  categoriesContainer: {
    marginBottom: 16,
  },
  categoriesContent: {
    paddingHorizontal: 16,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderRadius: 20,
    backgroundColor: '#333',
  },
  selectedCategory: {
    backgroundColor: '#e50914',
  },
  categoryText: {
    color: '#ccc',
    fontSize: 14,
    fontWeight: '600',
  },
  selectedCategoryText: {
    color: '#fff',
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
  channelsGrid: {
    paddingHorizontal: 16,
  },
  channelCard: {
    width: CARD_WIDTH,
    marginBottom: 16,
    marginHorizontal: 4,
  },
  imageContainer: {
    position: 'relative',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 8,
    backgroundColor: '#222',
    height: CARD_WIDTH * 0.7,
    justifyContent: 'center',
    alignItems: 'center',
  },
  channelLogo: {
    width: '80%',
    height: '80%',
    resizeMode: 'contain',
  },
  liveIndicator: {
    position: 'absolute',
    top: 4,
    left: 4,
    backgroundColor: '#ff0000',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 3,
  },
  liveText: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#fff',
  },
  qualityBadge: {
    position: 'absolute',
    bottom: 4,
    left: 4,
    backgroundColor: 'rgba(0,0,0,0.8)',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 3,
  },
  qualityText: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#fff',
  },
  favoriteButton: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 12,
    padding: 4,
  },
  channelName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 2,
    textAlign: 'center',
  },
  channelCategory: {
    fontSize: 10,
    color: '#999',
    textAlign: 'center',
  },
});

export default LiveTVScreen;
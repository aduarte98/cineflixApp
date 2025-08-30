import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { WebView } from 'react-native-webview';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';

const { width, height } = Dimensions.get('window');

const PlayerScreen: React.FC = () => {
  const router = useRouter();
  const { title, url } = useLocalSearchParams();

  const handleBack = () => {
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {title || 'Reproduzindo...'}
        </Text>
        <View style={styles.headerRight} />
      </View>

      {/* Player */}
      <View style={styles.playerContainer}>
        {url ? (
          <WebView
            source={{ uri: url as string }}
            style={styles.webview}
            allowsFullscreenVideo={true}
            mediaPlaybackRequiresUserAction={false}
            javaScriptEnabled={true}
            domStorageEnabled={true}
            startInLoadingState={true}
            onShouldStartLoadWithRequest={(request) => {
              // Bloquear anúncios - filtrar URLs de anúncios conhecidos
              const adDomains = [
                'googlesyndication.com',
                'doubleclick.net',
                'google-analytics.com',
                'googletagmanager.com',
                'facebook.com/tr',
                'ads.',
                'analytics.',
                'tracking.',
              ];
              
              const shouldBlock = adDomains.some(domain => 
                request.url.includes(domain)
              );
              
              if (shouldBlock) {
                console.log('Anúncio bloqueado:', request.url);
                return false;
              }
              
              return true;
            }}
            renderLoading={() => (
              <View style={styles.loadingContainer}>
                <Text style={styles.loadingText}>Carregando...</Text>
              </View>
            )}
          />
        ) : (
          <View style={styles.noContentContainer}>
            <Ionicons name="play-circle-outline" size={64} color="#666" />
            <Text style={styles.noContentText}>
              Nenhum conteúdo para reproduzir
            </Text>
            <TouchableOpacity style={styles.backToMenuButton} onPress={handleBack}>
              <Text style={styles.backToMenuText}>Voltar ao Menu</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#000',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
    marginHorizontal: 16,
  },
  headerRight: {
    width: 40,
  },
  playerContainer: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  loadingText: {
    color: '#fff',
    fontSize: 16,
    marginTop: 16,
  },
  noContentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  noContentText: {
    color: '#666',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 32,
  },
  backToMenuButton: {
    backgroundColor: '#e50914',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backToMenuText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default PlayerScreen;
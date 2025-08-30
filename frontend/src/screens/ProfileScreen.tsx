import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

interface UserProfile {
  name: string;
  email: string;
  isLoggedIn: boolean;
  watchHistory: number;
  favorites: number;
  ratings: number;
}

const ProfileScreen: React.FC = () => {
  const [user, setUser] = useState<UserProfile>({
    name: 'Usuário',
    email: 'usuario@exemplo.com',
    isLoggedIn: false,
    watchHistory: 0,
    favorites: 0,
    ratings: 0,
  });

  const [notifications, setNotifications] = useState(true);
  const [autoplay, setAutoplay] = useState(true);
  const [quality, setQuality] = useState('HD');

  const handleLogin = () => {
    Alert.alert(
      'Login',
      'Funcionalidade em desenvolvimento!\n\nEm breve você poderá:\n• Criar conta\n• Salvar favoritos\n• Avaliar filmes/séries\n• Sincronizar entre dispositivos',
      [{ text: 'OK' }]
    );
  };

  const handleRegister = () => {
    Alert.alert(
      'Cadastro',
      'Funcionalidade em desenvolvimento!\n\nCadastre-se para:\n• Salvar seus favoritos\n• Avaliar conteúdos\n• Receber recomendações personalizadas\n• Histórico de reprodução',
      [{ text: 'OK' }]
    );
  };

  const MenuItem: React.FC<{
    icon: keyof typeof Ionicons.glyphMap;
    title: string;
    subtitle?: string;
    onPress: () => void;
    showArrow?: boolean;
  }> = ({ icon, title, subtitle, onPress, showArrow = true }) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={styles.menuItemLeft}>
        <Ionicons name={icon} size={24} color="#fff" />
        <View style={styles.menuItemText}>
          <Text style={styles.menuItemTitle}>{title}</Text>
          {subtitle && <Text style={styles.menuItemSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      {showArrow && <Ionicons name="chevron-forward" size={20} color="#666" />}
    </TouchableOpacity>
  );

  const StatCard: React.FC<{
    icon: keyof typeof Ionicons.glyphMap;
    value: number;
    label: string;
  }> = ({ icon, value, label }) => (
    <View style={styles.statCard}>
      <Ionicons name={icon} size={24} color="#e50914" />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <ScrollView style={styles.scrollContainer}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Perfil</Text>
        </View>

        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <Ionicons name="person-circle" size={80} color="#e50914" />
          </View>
          
          {!user.isLoggedIn ? (
            <View style={styles.loginSection}>
              <Text style={styles.welcomeText}>Bem-vindo ao CineFlix4K!</Text>
              <Text style={styles.loginSubtext}>
                Faça login para salvar favoritos e avaliar conteúdos
              </Text>
              
              <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
                  <Text style={styles.loginButtonText}>Fazer Login</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.registerButton} onPress={handleRegister}>
                  <Text style={styles.registerButtonText}>Cadastrar-se</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <View style={styles.userInfo}>
              <Text style={styles.userName}>{user.name}</Text>
              <Text style={styles.userEmail}>{user.email}</Text>
              
              {/* Stats */}
              <View style={styles.statsContainer}>
                <StatCard
                  icon="play-circle"
                  value={user.watchHistory}
                  label="Assistidos"
                />
                <StatCard
                  icon="heart"
                  value={user.favorites}
                  label="Favoritos"
                />
                <StatCard
                  icon="star"
                  value={user.ratings}
                  label="Avaliações"
                />
              </View>
            </View>
          )}
        </View>

        {/* Menu Options */}
        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>Minha Conta</Text>
          
          <MenuItem
            icon="heart"
            title="Meus Favoritos"
            subtitle="Filmes, séries e animes salvos"
            onPress={() => Alert.alert('Em breve', 'Funcionalidade em desenvolvimento')}
          />
          
          <MenuItem
            icon="time"
            title="Histórico"
            subtitle="Conteúdos assistidos recentemente"
            onPress={() => Alert.alert('Em breve', 'Funcionalidade em desenvolvimento')}
          />
          
          <MenuItem
            icon="star"
            title="Minhas Avaliações"
            subtitle="Conteúdos que você avaliou"
            onPress={() => Alert.alert('Em breve', 'Funcionalidade em desenvolvimento')}
          />
        </View>

        {/* Settings */}
        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>Configurações</Text>
          
          <View style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <Ionicons name="notifications" size={24} color="#fff" />
              <View style={styles.menuItemText}>
                <Text style={styles.menuItemTitle}>Notificações</Text>
                <Text style={styles.menuItemSubtitle}>Novos conteúdos e atualizações</Text>
              </View>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: '#333', true: '#e50914' }}
              thumbColor={notifications ? '#fff' : '#ccc'}
            />
          </View>
          
          <View style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <Ionicons name="play" size={24} color="#fff" />
              <View style={styles.menuItemText}>
                <Text style={styles.menuItemTitle}>Reprodução Automática</Text>
                <Text style={styles.menuItemSubtitle}>Próximo episódio automaticamente</Text>
              </View>
            </View>
            <Switch
              value={autoplay}
              onValueChange={setAutoplay}
              trackColor={{ false: '#333', true: '#e50914' }}
              thumbColor={autoplay ? '#fff' : '#ccc'}
            />
          </View>
          
          <MenuItem
            icon="settings"
            title="Qualidade de Vídeo"
            subtitle={`Atual: ${quality}`}
            onPress={() => Alert.alert('Em breve', 'Configuração de qualidade em desenvolvimento')}
          />
          
          <MenuItem
            icon="shield-checkmark"
            title="Bloqueio de Anúncios"
            subtitle="Ativo - Nenhum anúncio será exibido"
            onPress={() => Alert.alert('Bloqueio Ativo', 'O bloqueio de anúncios está funcionando perfeitamente!')}
          />
        </View>

        {/* About */}
        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>Sobre</Text>
          
          <MenuItem
            icon="information-circle"
            title="Sobre o App"
            subtitle="Versão 1.0.0"
            onPress={() => Alert.alert('CineFlix4K', 'Aplicativo de streaming de filmes, séries e TV ao vivo.\n\nVersão: 1.0.0\nDesenvolvido com React Native')}
          />
          
          <MenuItem
            icon="help-circle"
            title="Ajuda e Suporte"
            subtitle="Dúvidas e problemas"
            onPress={() => Alert.alert('Em breve', 'Central de ajuda em desenvolvimento')}
          />
          
          <MenuItem
            icon="document-text"
            title="Termos de Uso"
            onPress={() => Alert.alert('Em breve', 'Termos de uso em desenvolvimento')}
          />
          
          <MenuItem
            icon="lock-closed"
            title="Política de Privacidade"
            onPress={() => Alert.alert('Em breve', 'Política de privacidade em desenvolvimento')}
          />
        </View>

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
  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e50914',
  },
  profileSection: {
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  avatarContainer: {
    marginBottom: 16,
  },
  loginSection: {
    alignItems: 'center',
    width: '100%',
  },
  welcomeText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  loginSubtext: {
    fontSize: 14,
    color: '#ccc',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  buttonContainer: {
    width: '100%',
    gap: 12,
  },
  loginButton: {
    backgroundColor: '#e50914',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  registerButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#e50914',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  registerButtonText: {
    color: '#e50914',
    fontSize: 16,
    fontWeight: 'bold',
  },
  userInfo: {
    alignItems: 'center',
    width: '100%',
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: '#ccc',
    marginBottom: 24,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  statCard: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#ccc',
    marginTop: 4,
  },
  menuSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#222',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuItemText: {
    marginLeft: 16,
    flex: 1,
  },
  menuItemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 2,
  },
  menuItemSubtitle: {
    fontSize: 14,
    color: '#ccc',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  footerText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#e50914',
    marginBottom: 4,
  },
  footerSubtext: {
    fontSize: 14,
    color: '#666',
  },
});

export default ProfileScreen;
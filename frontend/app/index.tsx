import React from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Import screens
import MoviesScreen from '../src/screens/MoviesScreen';
import SeriesScreen from '../src/screens/SeriesScreen';
import AnimesScreen from '../src/screens/AnimesScreen';
import LiveTVScreen from '../src/screens/LiveTVScreen';
import ProfileScreen from '../src/screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      <NavigationContainer independent={true}>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName: keyof typeof Ionicons.glyphMap;

              if (route.name === 'Filmes') {
                iconName = focused ? 'film' : 'film-outline';
              } else if (route.name === 'Séries') {
                iconName = focused ? 'tv' : 'tv-outline';
              } else if (route.name === 'Animes') {
                iconName = focused ? 'star' : 'star-outline';
              } else if (route.name === 'TV ao Vivo') {
                iconName = focused ? 'radio' : 'radio-outline';
              } else if (route.name === 'Perfil') {
                iconName = focused ? 'person' : 'person-outline';
              } else {
                iconName = 'help-outline';
              }

              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#e50914',
            tabBarInactiveTintColor: '#666',
            tabBarStyle: {
              backgroundColor: '#000',
              borderTopColor: '#333',
              height: 60,
              paddingBottom: 8,
              paddingTop: 8,
            },
            headerStyle: {
              backgroundColor: '#000',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          })}
        >
          <Tab.Screen name="Filmes" component={MoviesScreen} />
          <Tab.Screen name="Séries" component={SeriesScreen} />
          <Tab.Screen name="Animes" component={AnimesScreen} />
          <Tab.Screen name="TV ao Vivo" component={LiveTVScreen} />
          <Tab.Screen name="Perfil" component={ProfileScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
});
import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

export default function TabLayout() {
  return (
    <>
      <StatusBar style="light" backgroundColor="#000" />
      <Tabs
        screenOptions={{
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
        }}
      >
        <Tabs.Screen
          name="MoviesScreen"
          options={{
            title: 'Filmes',
            tabBarIcon: ({ color, focused }) => (
              <Ionicons 
                name={focused ? 'film' : 'film-outline'} 
                size={24} 
                color={color} 
              />
            ),
            headerTitle: 'Filmes',
          }}
        />
        <Tabs.Screen
          name="SeriesScreen"
          options={{
            title: 'Séries',
            tabBarIcon: ({ color, focused }) => (
              <Ionicons 
                name={focused ? 'tv' : 'tv-outline'} 
                size={24} 
                color={color} 
              />
            ),
            headerTitle: 'Séries',
          }}
        />
        <Tabs.Screen
          name="AnimesScreen"
          options={{
            title: 'Animes',
            tabBarIcon: ({ color, focused }) => (
              <Ionicons 
                name={focused ? 'star' : 'star-outline'} 
                size={24} 
                color={color} 
              />
            ),
            headerTitle: 'Animes',
          }}
        />
        <Tabs.Screen
          name="LiveTVScreen"
          options={{
            title: 'TV ao Vivo',
            tabBarIcon: ({ color, focused }) => (
              <Ionicons 
                name={focused ? 'radio' : 'radio-outline'} 
                size={24} 
                color={color} 
              />
            ),
            headerTitle: 'TV ao Vivo',
          }}
        />
        <Tabs.Screen
          name="ProfileScreen"
          options={{
            title: 'Perfil',
            tabBarIcon: ({ color, focused }) => (
              <Ionicons 
                name={focused ? 'person' : 'person-outline'} 
                size={24} 
                color={color} 
              />
            ),
            headerTitle: 'Perfil',
          }}
        />
        <Tabs.Screen
          name="player"
          options={{
            href: null, // Hide from tab bar
            headerTitle: 'Player',
          }}
        />
        <Tabs.Screen
          name="index"
          options={{
            href: null, // Hide from tab bar
          }}
        />
      </Tabs>
    </>
  );
}
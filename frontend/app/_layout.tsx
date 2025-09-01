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
          headerShown: false,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarIcon: ({ color, focused }) => (
              <Ionicons 
                name={focused ? 'home' : 'home-outline'} 
                size={24} 
                color={color} 
              />
            ),
          }}
        />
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
          }}
        />
        <Tabs.Screen
          name="player"
          options={{
            href: null,
          }}
        />
      </Tabs>
    </>
  );
}
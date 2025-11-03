// App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'; // Import Tab Navigator
import MovieListScreen from './src/screens/MovieListScreen';
import MovieDetailScreen from './src/screens/MovieDetailScreen';
import SongListScreen from './src/screens/SongListScreen'; // Import Layar Lagu
import Ionicons from 'react-native-vector-icons/Ionicons'; // Contoh ikon

// Definisikan tipe untuk navigasi
export type RootStackParamList = {
  MovieList: undefined;
  MovieDetail: { id: string; title: string };
  SongList: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<RootStackParamList>(); // Gunakan RootStackParamList

function MovieStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#1F2937' },
        headerTintColor: 'white',
        contentStyle: { backgroundColor: 'white' },
      }}
    >
      <Stack.Screen
        name="MovieList"
        component={MovieListScreen}
        options={{ title: 'Studio Ghibli Films' }}
      />
      <Stack.Screen
        name="MovieDetail"
        component={MovieDetailScreen}
        options={({ route }) => ({ title: route.params.title })}
      />
    </Stack.Navigator>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false, 
        tabBarActiveTintColor: '#6366F1', 
        tabBarInactiveTintColor: '#9CA3AF', 
        tabBarStyle: {
          backgroundColor: '#1F2937', 
          borderTopWidth: 0,
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: string;
          if (route.name === 'MovieList') {
            iconName = focused ? 'videocam' : 'videocam-outline';
          } else if (route.name === 'SongList') {
            iconName = focused ? 'musical-notes' : 'musical-notes-outline';
          } else {
            iconName = 'help-circle-outline'; 
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="MovieList" component={MovieStack} options={{ title: 'Films' }} />
      <Tab.Screen name="SongList" component={SongListScreen} options={{ title: 'Songs' }} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <MainTabs />
    </NavigationContainer>
  );
}
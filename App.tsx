import React, { useState, createContext, useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import WelcomeScreen from './src/screens/WelcomeScreen';
import HymnListScreen from './src/screens/HymnListScreen';
import HymnDetailScreen from './src/screens/HymnDetailScreen';
import { Hymn } from './data/hymns';

export type RootStackParamList = {
  Welcome: undefined;
  HymnList: undefined;
  HymnDetail: { hymn: Hymn };
};

// Theme Context
interface ThemeContextType {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  colors: {
    primary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    header: string;
    card: string;
  };
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const colors = {
    primary: '#f2c204',
    background: isDarkMode ? '#1a1a1a' : '#f8f9fa',
    surface: isDarkMode ? '#2d2d2d' : '#ffffff',
    text: isDarkMode ? '#ffffff' : '#2c3e50',
    textSecondary: isDarkMode ? '#b0b0b0' : '#7f8c8d',
    header: isDarkMode ? '#2d2d2d' : '#f2c204',
    card: isDarkMode ? '#3a3a3a' : '#ffffff',
  };

  const themeValue = {
    isDarkMode,
    toggleDarkMode,
    colors,
  };

  return (
    <ThemeContext.Provider value={themeValue}>
      <NavigationContainer>
        <StatusBar style={isDarkMode ? "light" : "dark"} />
        <View style={[styles.container, { backgroundColor: colors.background }]}>
          <Stack.Navigator
            initialRouteName="Welcome"
            screenOptions={{
              headerStyle: {
                backgroundColor: colors.header,
              },
              headerTintColor: '#fff',
              headerTitleStyle: {
                fontWeight: 'bold',
                fontSize: 18,
              },
            }}
          >
          <Stack.Screen 
            name="Welcome" 
            component={WelcomeScreen}
            options={{ 
              headerShown: false
            }}
          />
          <Stack.Screen 
            name="HymnList" 
            component={HymnListScreen}
            options={({ navigation }) => ({ 
              title: 'Smart Lutheran',
              headerTitleAlign: 'center',
              headerLeft: () => (
                <TouchableOpacity
                  onPress={() => navigation.navigate('Welcome')}
                  style={styles.backButton}
                >
                  <Ionicons name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>
              ),
              headerRight: () => (
                <TouchableOpacity
                  onPress={toggleDarkMode}
                  style={styles.themeToggleButton}
                >
                  <Ionicons 
                    name={isDarkMode ? "sunny" : "moon"} 
                    size={24} 
                    color="#fff" 
                  />
                </TouchableOpacity>
              )
            })}
          />
          <Stack.Screen 
            name="HymnDetail" 
            component={HymnDetailScreen}
            options={({ route }) => ({ 
              title: `${route.params.hymn.title}`,
              headerTitleAlign: 'center',
              headerRight: () => (
                <TouchableOpacity
                  onPress={toggleDarkMode}
                  style={styles.themeToggleButton}
                >
                  <Ionicons 
                    name={isDarkMode ? "sunny" : "moon"} 
                    size={24} 
                    color="#fff" 
                  />
                </TouchableOpacity>
              )
            })}
          />
          </Stack.Navigator>
        </View>
      </NavigationContainer>
    </ThemeContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backButton: {
    padding: 10,
    marginLeft: 10,
  },
  themeToggleButton: {
    padding: 10,
    marginRight: 10,
  },
});
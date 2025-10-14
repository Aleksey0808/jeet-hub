import { View, Image, StyleSheet, StatusBar, AppState, Linking, } from "react-native";
import React, { useEffect, useState } from 'react';
import { navigationRef, replace } from './navigationRef';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import PreviewScreen from './src/screens/PreviewScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import HomeScreen from './src/screens/HomeScreen';
import AddTravelScreen from './src/screens/AddTravelScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import StatsScreen from './src/screens/StatsScreen';
import { GameProvider } from "./src/context/GameContext"; 
import { FontProvider } from "./src/context/FontContext";
import Ionicons from '@expo/vector-icons/Ionicons';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import AntDesign from '@expo/vector-icons/AntDesign';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'HomeTab') {
            return <FontAwesome5 name="home" size={24} color={color} />
          } else if (route.name === 'Stats') {
            return <Ionicons name="stats-chart" size={24} color={color} />
          } else if (route.name === 'Settings') {
            return <AntDesign name="setting" size={24} color={color} />
          }
        },
        tabBarActiveTintColor: '#4AB416', 
        tabBarInactiveTintColor: '#fff',
        tabBarStyle: {
          backgroundColor: '#4b5157',
        },
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Stats" component={StatsScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false }} />
    </Tab.Navigator>
  );
};

export default function App() {

  useEffect(() => {
    const handleDeepLink = (url) => {
      if (!url || globalThis.__deeplinkRedirected) return;
  
      globalThis.__deeplinkRedirected = true;
      replace('Preview');
    };
  
    Linking.getInitialURL().then(handleDeepLink);
  
    const subscription = Linking.addEventListener('url', ({ url }) => {
      handleDeepLink(url);
    });
  
    return () => subscription.remove();
  }, []);
  
  return (
    <FontProvider>
    <GameProvider>
    <NavigationContainer ref={navigationRef}>
        <StatusBar 
              barStyle="light-content" 
              backgroundColor="transparent" 
              translucent 
            />
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Preview" component={PreviewScreen} />
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="Home" component={TabNavigator} />
        <Stack.Screen name="AddTravel" component={AddTravelScreen} />
      </Stack.Navigator>
    </NavigationContainer>
    </GameProvider>
    </FontProvider>
  );
}

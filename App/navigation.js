import React from 'react';
import { View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import Activity from './Activity/Activity';
import Analysis from './Analysis/AnalysisScreen';
import Home from './Home/Home';

import styles from './navigation.styles';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: true,
        tabBarActiveTintColor: '#22C55E',
        tabBarInactiveTintColor: '#94A3B8',
        tabBarLabelStyle: styles.label,
      }}
    >
      <Tab.Screen
        name="Activity"
        component={Activity}
        options={{
          tabBarLabel: 'Статистика',
          tabBarIcon: ({ focused, color }) => (
            <View style={[styles.iconWrapper, focused && styles.iconFocused,]}>
              <Ionicons name="stats-chart" size={22} color={focused ? '#020617' : color} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarLabel: 'Активность',
          tabBarIcon: ({ focused, color }) => (
            <View style={[styles.iconWrapper, focused && styles.iconFocused,]}>
              <Ionicons name="heart" size={22} color={focused ? '#020617' : color} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Analysis"
        component={Analysis}
        options={{
          tabBarLabel: 'Анализ фото',
          tabBarIcon: ({ focused, color }) => (
            <View style={[styles.iconWrapper, focused && styles.iconFocused,]}>
              <Ionicons name="search" size={22} color={focused ? '#020617' : color} />
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

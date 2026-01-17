import React from 'react';
import { View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import Activity from './Activity/Activity';
import Calculator from './Calculator/Calculator';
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
          tabBarLabel: 'Активность',
          tabBarIcon: ({ focused, color }) => (
            <View style={[styles.iconWrapper, focused && styles.iconFocused,]}>
              <Ionicons name="heart" size={22} color={focused ? '#020617' : color} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarLabel: 'Главное',
          tabBarIcon: ({ focused, color }) => (
            <View style={[styles.iconWrapper, focused && styles.iconFocused,]}>
              <Ionicons name="search" size={22} color={focused ? '#020617' : color} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Calculator"
        component={Calculator}
        options={{
          tabBarLabel: 'Калькулятор',
          tabBarIcon: ({ focused, color }) => (
            <View style={[styles.iconWrapper, focused && styles.iconFocused,]}>
              <Ionicons name="calculator" size={22} color={focused ? '#020617' : color} />
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

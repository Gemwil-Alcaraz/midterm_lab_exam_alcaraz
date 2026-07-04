import React from 'react';
import { View, StyleSheet, Pressable, GestureResponderEvent } from 'react-native';
import { Tabs } from 'expo-router';
import { DrawerToggleButton } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';

import { LightColors } from '@/constants/app-theme';

function ScanTabButton({
  onPress,
}: {
  onPress?: (e: GestureResponderEvent) => void;
}) {
  return (
    <View style={styles.scanButtonWrap}>
      <Pressable style={styles.scanButton} onPress={onPress}>
        <Ionicons name="qr-code-outline" size={26} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerTitle: 'News Feed - Fitness',
        headerStyle: { backgroundColor: LightColors.primary },
        headerTitleStyle: { color: '#FFFFFF', fontWeight: '700' },
        headerTintColor: '#FFFFFF',
        headerLeft: () => <DrawerToggleButton tintColor="#FFFFFF" />,
        tabBarActiveTintColor: LightColors.primary,
        tabBarInactiveTintColor: LightColors.textSecondary,
        tabBarStyle: styles.tabBar,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="scan"
        options={{
          title: '',
          tabBarIcon: () => null,
          tabBarButton: (props) => <ScanTabButton onPress={props.onPress} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color, size }) => <Ionicons name="settings-outline" size={size} color={color} />,
        }}
      />
      {/* Hidden tab: reachable only via router.push from the news feed's
          recipe card, never shown as its own tab bar icon. */}
      <Tabs.Screen name="details" options={{ href: null }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 64,
    paddingBottom: 8,
    paddingTop: 6,
  },
  scanButtonWrap: {
    flex: 1,
    alignItems: 'center',
  },
  scanButton: {
    position: 'absolute',
    bottom: 14,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: LightColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 6,
  },
});

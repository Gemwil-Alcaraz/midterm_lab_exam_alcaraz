import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Drawer } from 'expo-router/drawer';
import {
  DrawerContentScrollView,
  DrawerContentComponentProps,
} from '@react-navigation/drawer';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { LightColors, AppSpacing } from '@/constants/app-theme';

function CustomDrawerContent(props: DrawerContentComponentProps) {
  const activeRoute = props.state.routeNames[props.state.index];

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.content}>
      <Text style={styles.header}>Drawer Menus</Text>

      <DrawerLink
        icon="home"
        label="Home Dashboard"
        active={activeRoute === '(tabs)'}
        onPress={() => router.navigate('/(drawer)/(tabs)')}
      />
      <DrawerLink
        icon="person-outline"
        label="My Profile"
        active={activeRoute === 'profile'}
        onPress={() => router.push('/(drawer)/profile')}
      />

      <View style={styles.spacer} />

      <View style={styles.footer}>
        <DrawerLink
          icon="log-out-outline"
          label="Logout"
          danger
          onPress={() => router.push('/(drawer)/logout')}
        />
      </View>
    </DrawerContentScrollView>
  );
}

function DrawerLink({
  icon,
  label,
  onPress,
  active,
  danger,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
  active?: boolean;
  danger?: boolean;
}) {
  return (
    <TouchableOpacity
      style={[styles.item, active && styles.itemActive]}
      onPress={onPress}>
      <Ionicons
        name={icon}
        size={22}
        color={danger ? LightColors.danger : active ? LightColors.primary : LightColors.text}
      />
      <Text
        style={[
          styles.itemLabel,
          active && { color: LightColors.primary },
          danger && { color: LightColors.danger },
        ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

export default function DrawerLayout() {
  return (
    <Drawer
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{ headerShown: false }}>
      <Drawer.Screen name="(tabs)" />
      <Drawer.Screen name="profile" />
      {/* Hidden routes: reachable only via router.push, never shown in the
          drawer menu list itself. */}
      <Drawer.Screen name="account-details" options={{ drawerItemStyle: { display: 'none' } }} />
      <Drawer.Screen name="logout" options={{ drawerItemStyle: { display: 'none' } }} />
    </Drawer>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, paddingTop: AppSpacing.xl },
  header: {
    fontSize: 20,
    fontWeight: '700',
    color: LightColors.text,
    paddingHorizontal: AppSpacing.lg,
    marginBottom: AppSpacing.lg,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: AppSpacing.md,
    paddingVertical: 12,
    paddingHorizontal: AppSpacing.lg,
    marginHorizontal: AppSpacing.sm,
    borderRadius: 24,
  },
  itemActive: { backgroundColor: '#E7F3FE' },
  itemLabel: { fontSize: 16, color: LightColors.text, fontWeight: '500' },
  spacer: { flex: 1 },
  footer: {
    borderTopWidth: 1,
    borderTopColor: LightColors.border,
    paddingTop: AppSpacing.sm,
    paddingBottom: AppSpacing.lg,
  },
});

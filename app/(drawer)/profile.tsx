import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { DrawerToggleButton } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';

import { useAuth } from '@/contexts/auth-context';
import { LightColors, AppSpacing } from '@/constants/app-theme';

export default function ProfileScreen() {
  const { user } = useAuth();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <DrawerToggleButton tintColor="#FFFFFF" />
        <Text style={styles.headerTitle}>User Profile</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.avatarWrap}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={40} color="#FFFFFF" />
          </View>
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.email}>{user.email}</Text>
        </View>

        <View style={styles.settingsCard}>
          <Ionicons name="settings-outline" size={20} color={LightColors.primary} />
          <View style={{ flex: 1 }}>
            <Text style={styles.settingsTitle}>User Profile Settings:</Text>
            <Text style={styles.settingsSubtitle}>Manage account and personal data.</Text>
          </View>
        </View>

        <View style={styles.list}>
          <ProfileRow
            icon="information-circle-outline"
            label="About"
            onPress={() => router.push('/(drawer)/account-details')}
          />
          <ProfileRow icon="key-outline" label="Account Security" />
          <ProfileRow icon="notifications-outline" label="Notifications" isLast />
        </View>

        <Text style={styles.footer}></Text>
      </ScrollView>
    </View>
  );
}

function ProfileRow({
  icon,
  label,
  onPress,
  isLast,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress?: () => void;
  isLast?: boolean;
}) {
  return (
    <TouchableOpacity
      style={[styles.row, !isLast && styles.rowBorder]}
      onPress={onPress}
      disabled={!onPress}
      activeOpacity={onPress ? 0.6 : 1}>
      <Ionicons name={icon} size={20} color={LightColors.textSecondary} />
      <Text style={styles.rowLabel}>{label}</Text>
      <View style={{ flex: 1 }} />
      <Ionicons name="chevron-forward" size={18} color={LightColors.textSecondary} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: LightColors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: LightColors.primary,
    paddingTop: 54,
    paddingBottom: AppSpacing.sm,
    paddingHorizontal: AppSpacing.xs,
    gap: AppSpacing.xs,
  },
  headerTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: '700' },
  content: { padding: AppSpacing.md, gap: AppSpacing.lg, alignItems: 'center' },
  avatarWrap: { alignItems: 'center', gap: 4 },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: LightColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: AppSpacing.xs,
  },
  name: { fontSize: 19, fontWeight: '700', color: LightColors.text },
  email: { fontSize: 13, color: LightColors.textSecondary },
  settingsCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: AppSpacing.sm,
    backgroundColor: LightColors.surface,
    borderLeftWidth: 3,
    borderLeftColor: LightColors.primary,
    borderRadius: 8,
    padding: AppSpacing.md,
    width: '100%',
  },
  settingsTitle: { fontWeight: '700', color: LightColors.text, fontSize: 15 },
  settingsSubtitle: { color: LightColors.textSecondary, fontSize: 13, marginTop: 2 },
  list: { width: '100%' },
  row: { flexDirection: 'row', alignItems: 'center', gap: AppSpacing.sm, paddingVertical: 14 },
  rowBorder: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: LightColors.border },
  rowLabel: { fontSize: 15, color: LightColors.text },
  footer: { color: LightColors.textSecondary, fontSize: 11, marginTop: AppSpacing.lg },
});

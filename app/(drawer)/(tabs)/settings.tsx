import React from 'react';
import { View, Text, TouchableOpacity, Switch, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useAppTheme } from '@/contexts/theme-context';
import { AppSpacing } from '@/constants/app-theme';

export default function SettingsScreen() {
  const { colors, isDarkMode, toggleDarkMode } = useAppTheme();
  const [pushEnabled, setPushEnabled] = React.useState(true);

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={styles.content}>
      <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>APP PREFERENCES</Text>
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <SettingRow
          icon="moon"
          iconBg="#3A3B3C"
          label="Dark Mode"
          textColor={colors.text}
          right={
            <Switch
              value={isDarkMode}
              onValueChange={toggleDarkMode}
              trackColor={{ false: colors.border, true: colors.primary }}
            />
          }
        />
        <SettingRow
          icon="notifications"
          iconBg="#D97706"
          label="Push Notifications"
          textColor={colors.text}
          isLast
          right={
            <Switch
              value={pushEnabled}
              onValueChange={setPushEnabled}
              trackColor={{ false: colors.border, true: colors.primary }}
            />
          }
        />
      </View>

      <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>SYSTEM & SUPPORT</Text>
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <SettingRow
          icon="globe"
          iconBg="#16A34A"
          label="Language"
          textColor={colors.text}
          right={
            <View style={styles.rowInline}>
              <Text style={{ color: colors.textSecondary, fontSize: 15 }}>English</Text>
              <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
            </View>
          }
        />
        <SettingRow
          icon="help-circle"
          iconBg="#2563EB"
          label="Help & Feedback"
          textColor={colors.text}
          isLast
          right={<Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />}
        />
      </View>
    </ScrollView>
  );
}

function SettingRow({
  icon,
  iconBg,
  label,
  right,
  textColor,
  isLast,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  iconBg: string;
  label: string;
  right?: React.ReactNode;
  textColor: string;
  isLast?: boolean;
}) {
  return (
    <View style={[styles.row, !isLast && styles.rowBorder, { borderBottomColor: '#00000010' }]}>
      <View style={[styles.iconBadge, { backgroundColor: iconBg }]}>
        <Ionicons name={icon} size={18} color="#FFFFFF" />
      </View>
      <Text style={[styles.label, { color: textColor }]}>{label}</Text>
      <View style={{ flex: 1 }} />
      {right}
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: AppSpacing.md, gap: AppSpacing.lg, paddingBottom: AppSpacing.xl },
  sectionTitle: { fontSize: 12, fontWeight: '700', letterSpacing: 0.5, marginLeft: AppSpacing.xs },
  card: { borderRadius: 12, borderWidth: 1, overflow: 'hidden' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: AppSpacing.md,
    paddingVertical: 14,
    gap: AppSpacing.sm,
  },
  rowBorder: { borderBottomWidth: StyleSheet.hairlineWidth },
  iconBadge: { width: 32, height: 32, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  label: { fontSize: 16, fontWeight: '500' },
  rowInline: { flexDirection: 'row', alignItems: 'center', gap: AppSpacing.xs },
});

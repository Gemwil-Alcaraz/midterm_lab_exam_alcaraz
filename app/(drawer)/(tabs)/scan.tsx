import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useAppTheme } from '@/contexts/theme-context';
import { AppSpacing } from '@/constants/app-theme';

export default function ScanScreen() {
  const { colors } = useAppTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Ionicons name="scan-outline" size={48} color={colors.primary} />
      <Text style={[styles.title, { color: colors.text }]}>Scan QR Code</Text>

      <View style={[styles.frame, { borderColor: colors.primary }]}>
        <View style={styles.frameDotWrap}>
          <View style={[styles.frameDot, { backgroundColor: colors.textSecondary }]} />
        </View>
      </View>

      <Text style={[styles.hint, { color: colors.textSecondary }]}>
        Place QR code inside the frame
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', paddingTop: AppSpacing.xl * 2, gap: AppSpacing.lg },
  title: { fontSize: 20, fontWeight: '700' },
  frame: {
    width: 220,
    height: 220,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  frameDotWrap: { alignItems: 'center', justifyContent: 'center' },
  frameDot: { width: 10, height: 10, borderRadius: 5, opacity: 0.5 },
  hint: { fontSize: 13 },
});

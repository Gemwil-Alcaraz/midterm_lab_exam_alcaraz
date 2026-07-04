import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { LightColors, AppSpacing } from '@/constants/app-theme';

const ACCOUNT = {
  srCode: '15-96819',
  fullName: 'Jason Cabalag Magsino',
  status: 'Enrolled',
  course: 'Bachelor of Science in Information Technology (BSIT)',
  address: 'Brgy. Reparo, Sitio Tampisaw Nasugbu Batangas',
};

export default function AccountDetailsScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backRow}>
          <Ionicons name="chevron-back" size={22} color="#FFFFFF" />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Account Details</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Detailed Account Info</Text>

        <Field label="SR-Code:" value={ACCOUNT.srCode} />
        <Field label="Full name:" value={ACCOUNT.fullName} />
        <Field label="Account Status:" value={ACCOUNT.status} />
        <Field label="Course:" value={ACCOUNT.course} />
        <Field label="Address:" value={ACCOUNT.address} />

        <Text style={styles.footer}>© 2026 Midterm Lab Exam, React Native</Text>
      </ScrollView>
    </View>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <Text style={styles.fieldValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: LightColors.background },
  header: {
    backgroundColor: LightColors.primary,
    paddingTop: 54,
    paddingBottom: AppSpacing.sm,
    paddingHorizontal: AppSpacing.md,
  },
  backRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  backText: { color: '#FFFFFF', fontSize: 15, marginLeft: 2 },
  headerTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: '700' },
  content: { padding: AppSpacing.lg, gap: AppSpacing.md },
  title: { fontSize: 20, fontWeight: '700', color: LightColors.primary, marginBottom: AppSpacing.sm },
  field: { gap: 2 },
  fieldLabel: { fontSize: 13, color: LightColors.textSecondary },
  fieldValue: { fontSize: 16, fontWeight: '700', color: LightColors.text },
  footer: { color: LightColors.textSecondary, fontSize: 11, marginTop: AppSpacing.xl, textAlign: 'center' },
});

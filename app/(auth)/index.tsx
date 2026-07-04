import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useAuth } from '@/contexts/auth-context';
import { LightColors, AppSpacing } from '@/constants/app-theme';

export default function WelcomeScreen() {
  const { login } = useAuth();

  return (
    <View style={styles.container}>
      <View style={styles.center}>
        <Text style={styles.title}>Welcome to Fitness-{'\n'}Diet App</Text>
        <Ionicons
          name="heart"
          size={72}
          color={LightColors.textSecondary}
          style={styles.icon}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={login}>
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>© 2026 Midterm Lab Exam, React Native</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: LightColors.background,
    paddingHorizontal: AppSpacing.lg,
    paddingBottom: AppSpacing.xl,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: AppSpacing.lg,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: LightColors.text,
    textAlign: 'center',
  },
  icon: { opacity: 0.8 },
  button: {
    backgroundColor: LightColors.primary,
    borderRadius: 30,
    paddingVertical: 16,
    alignItems: 'center',
    width: '100%',
  },
  buttonText: { color: '#FFFFFF', fontSize: 17, fontWeight: '700' },
  footer: { color: LightColors.textSecondary, fontSize: 11, marginTop: AppSpacing.lg },
});

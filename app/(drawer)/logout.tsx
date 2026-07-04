import React, { useEffect } from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';

import { useAuth } from '@/contexts/auth-context';
import { LightColors, AppSpacing } from '@/constants/app-theme';

export default function LogoutScreen() {
  const { logout } = useAuth();

  useEffect(() => {
    // Dropping auth here flips the root layout's Stack.Protected guard,
    // which unmounts the (drawer) stack entirely and lands the user back
    // on the (auth) welcome screen with no way to swipe back in.
    logout();
  }, [logout]);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={LightColors.primary} />
      <Text style={styles.text}>Logging out...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: AppSpacing.md,
    backgroundColor: LightColors.background,
  },
  text: { color: LightColors.textSecondary, fontSize: 14 },
});

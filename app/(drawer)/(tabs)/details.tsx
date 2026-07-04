import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { useAppTheme } from '@/contexts/theme-context';
import { AppSpacing } from '@/constants/app-theme';

const INGREDIENTS = [
  '1 cup Fresh Avocado (sliced)',
  '1/2 cup Quinoa or Brown Rice (cooked)',
  '1/2 cup Cherry Tomatoes (halved)',
  '100g Grilled Chicken Breast or Tofu',
  '1 tbsp Olive Oil & Lemon juice dressing',
  'A pinch of Salt and Black Pepper',
];

const STEPS = [
  'Prepare the base by placing the cooked quinoa or brown rice into a clean, presentation bowl.',
  'Arrange the sliced fresh avocado, halved cherry tomatoes, and grilled chicken breast evenly on top of the base.',
  'Drizzle the mixture with olive oil and fresh lemon juice dressing for a refreshing zest.',
  'Season with a pinch of salt and cracked black pepper according to your taste preferences.',
  'Serve immediately and enjoy your ultimate nutrient-dense post-workout meal!',
];

export default function DetailsScreen() {
  const { colors } = useAppTheme();
  const [checked, setChecked] = useState<boolean[]>(INGREDIENTS.map(() => false));

  const toggle = (index: number) => {
    setChecked((prev) => prev.map((v, i) => (i === index ? !v : v)));
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Secondary in-screen header, layered under the tab navigator's own
          "News Feed - Fitness" header. */}
      <View style={[styles.subHeader, { backgroundColor: colors.primary }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backRow}>
          <Ionicons name="chevron-back" size={22} color="#FFFFFF" />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.subHeaderTitle}>Special Recipe</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>
          Premium Healthy Avocado & Quinoa Bowl 🥣
        </Text>
        <Text style={[styles.description, { color: colors.textSecondary }]}>
          A perfect balance of healthy fats, complex carbohydrates, and lean protein designed to
          refuel your body.
        </Text>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Ionicons name="time-outline" size={22} color={colors.textSecondary} />
            <Text style={[styles.statValue, { color: colors.text }]}>15 Mins</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>PREP TIME</Text>
          </View>
          <View style={styles.statBox}>
            <Ionicons name="flame-outline" size={22} color={colors.textSecondary} />
            <Text style={[styles.statValue, { color: colors.text }]}>350 kcal</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>CALORIES</Text>
          </View>
          <View style={styles.statBox}>
            <Ionicons name="fitness-outline" size={22} color={colors.textSecondary} />
            <Text style={[styles.statValue, { color: colors.text }]}>High</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>PROTEIN</Text>
          </View>
        </View>

        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Ingredients Checklist</Text>
          <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>
            Tap ingredients to check off what you have:
          </Text>
          {INGREDIENTS.map((ingredient, index) => (
            <TouchableOpacity
              key={ingredient}
              style={styles.checkRow}
              onPress={() => toggle(index)}>
              <Ionicons
                name={checked[index] ? 'checkbox' : 'square-outline'}
                size={22}
                color={checked[index] ? colors.primary : colors.textSecondary}
              />
              <Text
                style={[
                  styles.checkLabel,
                  { color: colors.text },
                  checked[index] && styles.checkLabelDone,
                ]}>
                {ingredient}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Preparation Steps</Text>
          {STEPS.map((step, index) => (
            <View key={step} style={styles.stepRow}>
              <View style={[styles.stepBadge, { backgroundColor: colors.primary }]}>
                <Text style={styles.stepBadgeText}>{index + 1}</Text>
              </View>
              <Text style={[styles.stepText, { color: colors.text }]}>{step}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  subHeader: { paddingTop: AppSpacing.sm, paddingBottom: AppSpacing.md, paddingHorizontal: AppSpacing.md },
  backRow: { flexDirection: 'row', alignItems: 'center', marginBottom: AppSpacing.xs },
  backText: { color: '#FFFFFF', fontSize: 15, marginLeft: 2 },
  subHeaderTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: '700' },
  content: { padding: AppSpacing.md, gap: AppSpacing.md, paddingBottom: AppSpacing.xl },
  title: { fontSize: 22, fontWeight: '700' },
  description: { fontSize: 14, lineHeight: 20 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around' },
  statBox: { alignItems: 'center', gap: 4 },
  statValue: { fontSize: 15, fontWeight: '700' },
  statLabel: { fontSize: 10, letterSpacing: 0.5 },
  section: { borderRadius: 12, borderWidth: 1, padding: AppSpacing.md, gap: AppSpacing.sm },
  sectionTitle: { fontSize: 17, fontWeight: '700' },
  sectionSubtitle: { fontSize: 13, marginBottom: AppSpacing.xs },
  checkRow: { flexDirection: 'row', alignItems: 'center', gap: AppSpacing.sm, paddingVertical: 6 },
  checkLabel: { fontSize: 14, flex: 1 },
  checkLabelDone: { textDecorationLine: 'line-through', opacity: 0.6 },
  stepRow: { flexDirection: 'row', gap: AppSpacing.sm, alignItems: 'flex-start' },
  stepBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  stepBadgeText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  stepText: { fontSize: 14, lineHeight: 20, flex: 1 },
});

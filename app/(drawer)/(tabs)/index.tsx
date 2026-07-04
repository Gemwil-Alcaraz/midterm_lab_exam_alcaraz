import React from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { useAppTheme } from '@/contexts/theme-context';
import { AppSpacing } from '@/constants/app-theme';

type Post = {
  id: string;
  author: string;
  time: string;
  body: string;
  likes: number;
  comments: number;
  recipeCard?: boolean;
};

const POSTS: Post[] = [
  {
    id: '1',
    author: 'Chef Pinoy',
    time: '2 hrs ago',
    body: 'Sharing my top-secret Healthy Bowl recipe today! Best for breakfast or post-workout meals. 🥗🥑',
    likes: 124,
    comments: 42,
    recipeCard: true,
  },
  {
    id: '2',
    author: 'Maria Santos',
    time: '5 hrs ago',
    body: 'Just finished my 5K morning run around the campus! Feels so refreshing. Keep moving guys! 🏃‍♀️💧',
    likes: 89,
    comments: 12,
  },
  {
    id: '3',
    author: 'Fitness Guide',
    time: 'Yesterday',
    body: 'Quick reminder: Drinking water before meals helps boost metabolism by 24-30% over a period of 1-1.5 hours. Stay hydrated! 💧',
    likes: 310,
    comments: 95,
  },
];

export default function DashboardScreen() {
  const { colors } = useAppTheme();

  return (
    <FlatList
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={styles.content}
      data={POSTS}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={
        <View style={[styles.composer, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.composerAvatar}>
            <Ionicons name="person" size={20} color="#FFFFFF" />
          </View>
          <TextInput
            editable={false}
            placeholder="What's on your mind, Jason?"
            placeholderTextColor={colors.textSecondary}
            style={[styles.composerInput, { color: colors.text }]}
          />
        </View>
      }
      renderItem={({ item }) => (
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.cardHeader}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {item.author
                  .split(' ')
                  .map((w) => w[0])
                  .join('')
                  .slice(0, 2)}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.author, { color: colors.text }]}>{item.author}</Text>
              <Text style={[styles.time, { color: colors.textSecondary }]}>{item.time}</Text>
            </View>
            <Ionicons name="ellipsis-horizontal" size={18} color={colors.textSecondary} />
          </View>

          <Text style={[styles.body, { color: colors.text }]}>{item.body}</Text>

          {item.recipeCard && (
            <TouchableOpacity
              style={[styles.recipeCard, { borderColor: colors.border }]}
              onPress={() => router.push('/(drawer)/(tabs)/details')}>
              <Ionicons name="restaurant" size={20} color={colors.primary} />
              <View style={{ flex: 1 }}>
                <Text style={[styles.recipeTitle, { color: colors.primary }]}>
                  Special Healthy Recipe
                </Text>
                <Text style={[styles.recipeSubtitle, { color: colors.textSecondary }]}>
                  Click to view details and ingredients
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
            </TouchableOpacity>
          )}

          <View style={styles.statsRow}>
            <Text style={[styles.statText, { color: colors.textSecondary }]}>
              👍 {item.likes} Likes
            </Text>
            <Text style={[styles.statText, { color: colors.textSecondary }]}>
              {item.comments} Comments
            </Text>
          </View>

          <View style={[styles.actionsRow, { borderTopColor: colors.border }]}>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="thumbs-up-outline" size={18} color={colors.textSecondary} />
              <Text style={[styles.actionText, { color: colors.textSecondary }]}>Like</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="chatbubble-outline" size={18} color={colors.textSecondary} />
              <Text style={[styles.actionText, { color: colors.textSecondary }]}>Comment</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="arrow-redo-outline" size={18} color={colors.textSecondary} />
              <Text style={[styles.actionText, { color: colors.textSecondary }]}>Share</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  content: { padding: AppSpacing.md, gap: AppSpacing.md },
  composer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: AppSpacing.sm,
    borderRadius: 12,
    borderWidth: 1,
    padding: AppSpacing.sm,
    marginBottom: AppSpacing.md,
  },
  composerAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#1E9BE0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  composerInput: { flex: 1, fontSize: 15 },
  card: {
    borderRadius: 12,
    borderWidth: 1,
    padding: AppSpacing.md,
    marginBottom: AppSpacing.md,
    gap: AppSpacing.sm,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: AppSpacing.sm },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#3A3B3C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#FFFFFF', fontWeight: '700', fontSize: 13 },
  author: { fontWeight: '700', fontSize: 15 },
  time: { fontSize: 12 },
  body: { fontSize: 14, lineHeight: 20 },
  recipeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: AppSpacing.sm,
    borderWidth: 1,
    borderRadius: 10,
    padding: AppSpacing.sm,
  },
  recipeTitle: { fontWeight: '700', fontSize: 14 },
  recipeSubtitle: { fontSize: 12 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  statText: { fontSize: 12 },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    paddingTop: AppSpacing.sm,
  },
  actionButton: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  actionText: { fontSize: 13, fontWeight: '600' },
});

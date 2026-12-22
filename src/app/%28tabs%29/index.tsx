import { router } from 'expo-router';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { PageHeader } from '../../components/PageHeader';
import { BorderRadius, Colors, FontSize, FontWeight, Spacing } from '../../constants/theme';

const PLACEHOLDER_PAGES = [
  { slug: 'getting-started', title: 'Getting Started', excerpt: 'Introduction to this wiki.' },
  { slug: 'contributing', title: 'Contributing', excerpt: 'How to contribute to this wiki.' },
  { slug: 'faq', title: 'FAQ', excerpt: 'Frequently asked questions.' },
];

export default function PagesScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <PageHeader
        title="Wiki Pages"
        rightAction={{ label: '+ New', onPress: () => router.push('/(tabs)/new') }}
      />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.list}>
        <Text style={styles.sectionLabel}>All Pages</Text>
        {PLACEHOLDER_PAGES.map((page) => (
          <TouchableOpacity
            key={page.slug}
            style={styles.card}
            activeOpacity={0.7}
            onPress={() => router.push(`/${page.slug}`)}
          >
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{page.title}</Text>
              <Text style={styles.cardExcerpt} numberOfLines={2}>
                {page.excerpt}
              </Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flex: 1,
  },
  list: {
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  sectionLabel: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: Spacing.xs,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
    padding: Spacing.md,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    color: Colors.text,
    marginBottom: 2,
  },
  cardExcerpt: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  chevron: {
    fontSize: 22,
    color: Colors.borderStrong,
    marginLeft: Spacing.sm,
  },
});

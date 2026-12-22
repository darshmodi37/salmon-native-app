import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { PageHeader } from '../../components/PageHeader';
import { Colors, FontSize, FontWeight, Spacing } from '../../constants/theme';

export default function SearchScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <PageHeader title="Search" />
      <View style={styles.body}>
        <View style={styles.searchBarPlaceholder}>
          <Text style={styles.searchIcon}>🔍</Text>
          <Text style={styles.searchPlaceholderText}>Search wiki pages…</Text>
        </View>
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>📚</Text>
          <Text style={styles.emptyTitle}>Find anything</Text>
          <Text style={styles.emptySubtitle}>
            Full-text search across all wiki pages will appear here.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  body: {
    flex: 1,
    padding: Spacing.md,
  },
  searchBarPlaceholder: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceAlt,
    borderRadius: 10,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  searchIcon: {
    fontSize: 16,
  },
  searchPlaceholderText: {
    fontSize: FontSize.md,
    color: Colors.textDisabled,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingBottom: Spacing.xxl,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: Spacing.sm,
  },
  emptyTitle: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.semibold,
    color: Colors.text,
  },
  emptySubtitle: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 260,
  },
});

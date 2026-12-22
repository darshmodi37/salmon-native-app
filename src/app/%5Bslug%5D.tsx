import { useLocalSearchParams } from 'expo-router';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Colors, FontSize, FontWeight, Spacing } from '../constants/theme';

export default function WikiPageScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();

  const title = slug
    ? slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
    : 'Wiki Page';

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <View style={styles.meta}>
          <Text style={styles.metaText}>Last edited just now · Draft</Text>
        </View>
        <View style={styles.divider} />
        <Text style={styles.bodyPlaceholder}>
          Page content will be rendered here. The rich text editor and viewer will be built as part
          of the wiki page creation and editing stories.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

export function generateStaticParams() {
  return [];
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: Spacing.lg,
  },
  title: {
    fontSize: FontSize.xxxl,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    lineHeight: 36,
    marginBottom: Spacing.sm,
  },
  meta: {
    marginBottom: Spacing.md,
  },
  metaText: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.border,
    marginBottom: Spacing.lg,
  },
  bodyPlaceholder: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    lineHeight: 24,
  },
});

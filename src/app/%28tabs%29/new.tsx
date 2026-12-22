import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { PageHeader } from '../../components/PageHeader';
import { BorderRadius, Colors, FontSize, FontWeight, Spacing } from '../../constants/theme';

export default function NewPageScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <PageHeader title="New Page" />
      <View style={styles.body}>
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>✏️</Text>
          <Text style={styles.emptyTitle}>Create a wiki page</Text>
          <Text style={styles.emptySubtitle}>
            The rich text editor and page settings will be built here.
          </Text>
        </View>
        <View style={styles.actionRow}>
          <View style={[styles.actionBtn, styles.actionBtnSecondary]}>
            <Text style={[styles.actionBtnText, styles.actionBtnTextSecondary]}>
              Save Draft
            </Text>
          </View>
          <View style={[styles.actionBtn, styles.actionBtnPrimary]}>
            <Text style={[styles.actionBtnText, styles.actionBtnTextPrimary]}>
              Publish
            </Text>
          </View>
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
    justifyContent: 'space-between',
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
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
  actionRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    paddingBottom: Spacing.sm,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
  },
  actionBtnPrimary: {
    backgroundColor: Colors.primary,
  },
  actionBtnSecondary: {
    backgroundColor: Colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.borderStrong,
  },
  actionBtnText: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
  },
  actionBtnTextPrimary: {
    color: Colors.background,
  },
  actionBtnTextSecondary: {
    color: Colors.text,
  },
});

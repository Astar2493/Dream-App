// styles/shared.ts
// Styles réutilisables dans toute l'app

import { StyleSheet } from "react-native";
import { colors, typography, spacing, radius, shadow } from "./theme";

export const sharedStyles = StyleSheet.create({

  // ─── Conteneurs ─────────────────────────────────────────────
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.base,
  },
  screenScrollContent: {
    paddingBottom: spacing.xxxl,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow.soft,
  },
  cardAlt: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },

  // ─── Typographie ────────────────────────────────────────────
  heading1: {
    fontSize: typography.xxl,
    fontWeight: typography.bold,
    color: colors.textPrimary,
    lineHeight: typography.xxl * typography.tight,
    marginBottom: spacing.sm,
  },
  heading2: {
    fontSize: typography.xl,
    fontWeight: typography.semibold,
    color: colors.textPrimary,
    lineHeight: typography.xl * typography.tight,
    marginBottom: spacing.sm,
  },
  heading3: {
    fontSize: typography.lg,
    fontWeight: typography.medium,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  bodyText: {
    fontSize: typography.base,
    fontWeight: typography.regular,
    color: colors.textSecondary,
    lineHeight: typography.base * typography.normal,
  },
  caption: {
    fontSize: typography.sm,
    color: colors.textMuted,
    lineHeight: typography.sm * typography.normal,
  },
  labelText: {
    fontSize: typography.sm,
    fontWeight: typography.medium,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  errorText: {
    fontSize: typography.sm,
    color: colors.error,
    marginTop: spacing.xs,
  },

  // ─── Formulaire ─────────────────────────────────────────────
  input: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    marginBottom: spacing.md,
  },
  inputGroup: {
    marginBottom: spacing.base,
  },
  fieldLabel: {
    fontSize: typography.sm,
    fontWeight: typography.medium,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },

  // ─── Boutons ────────────────────────────────────────────────
  buttonPrimary: {
    backgroundColor: colors.primary,
    borderRadius: radius.round,
    paddingVertical: spacing.md,
    marginVertical: spacing.xs,
  },
  buttonSecondary: {
    borderRadius: radius.round,
    paddingVertical: spacing.md,
    marginVertical: spacing.xs,
    borderColor: colors.primaryLight,
  },
  buttonDanger: {
    backgroundColor: colors.accentLight,
    borderRadius: radius.round,
    paddingVertical: spacing.md,
    marginVertical: spacing.xs,
  },
  buttonText: {
    color: colors.textOnPrimary,
    fontWeight: typography.medium,
    fontSize: typography.base,
  },
  buttonLink: {
    paddingVertical: spacing.xs,
  },

  // ─── Checkbox & toggles ─────────────────────────────────────
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.md,
    marginBottom: spacing.base,
    paddingHorizontal: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },

  // ─── Séparateurs ────────────────────────────────────────────
  divider: {
    height: 1,
    backgroundColor: colors.divider,
    marginVertical: spacing.base,
  },

  // ─── Tags / Badges ──────────────────────────────────────────
  tag: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.round,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    marginRight: spacing.xs,
    marginBottom: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tagText: {
    fontSize: typography.sm,
    color: colors.textSecondary,
    fontWeight: typography.medium,
  },
  tagPrimary: {
    backgroundColor: colors.primaryLight,
    borderRadius: radius.round,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  tagPrimaryText: {
    fontSize: typography.sm,
    color: colors.primaryDark,
    fontWeight: typography.medium,
  },

  // ─── Dream card (spécifique à l'app) ────────────────────────
  dreamCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.xl,
    marginBottom: spacing.base,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow.soft,
  },
  dreamCardTitle: {
    fontSize: typography.md,
    fontWeight: typography.semibold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  dreamCardMeta: {
    fontSize: typography.sm,
    color: colors.textMuted,
    marginBottom: spacing.sm,
  },
  dreamCardBody: {
    fontSize: typography.base,
    color: colors.textSecondary,
    lineHeight: typography.base * typography.relaxed,
  },
  dreamCardActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: spacing.sm,
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },

  // ─── Search bar ─────────────────────────────────────────────
  searchBar: {
    backgroundColor: colors.surface,
    borderRadius: radius.round,
    marginBottom: spacing.base,
    borderWidth: 1,
    borderColor: colors.border,
  },

  // ─── Rows & layouts ─────────────────────────────────────────
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  rowSpaced: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  tagsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: spacing.xs,
  },

  // ─── Section headers ────────────────────────────────────────
  sectionHeader: {
    fontSize: typography.sm,
    fontWeight: typography.semibold,
    color: colors.textMuted,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: spacing.sm,
    marginTop: spacing.base,
  },
});

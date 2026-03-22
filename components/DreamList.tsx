// components/DreamList.tsx

import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Button, TextInput } from "react-native-paper";
import { useRouter } from "expo-router";
import { useDreamList } from "../hooks/useDreamList";
import { sharedStyles } from "../styles/shared";
import { colors, spacing, radius, typography } from "../styles/theme";

export default function DreamList() {
  const router = useRouter();
  const { filteredDreams, searchText, setSearchText, deleteDream } = useDreamList();

  return (
    <View style={sharedStyles.screen}>

      {/* ─── Barre de recherche ─── */}
      <TextInput
        placeholder="Rechercher un rêve..."
        value={searchText}
        onChangeText={setSearchText}
        mode="outlined"
        left={<TextInput.Icon icon="magnify" color={colors.textMuted} />}
        style={sharedStyles.searchBar}
        outlineStyle={styles.searchOutline}
        activeOutlineColor={colors.primary}
      />

      <Text style={sharedStyles.heading2}>Mes rêves</Text>

      {filteredDreams.length === 0 && (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>✦</Text>
          <Text style={styles.emptyTitle}>Aucun rêve trouvé</Text>
          <Text style={styles.emptySubtitle}>
            {searchText
              ? "Essaie d'autres mots-clés"
              : "Commence par enregistrer ton premier rêve"}
          </Text>
        </View>
      )}

      {filteredDreams.map((dream: any, index: number) => (
        <View key={index} style={sharedStyles.dreamCard}>

          {/* ─── En-tête de la card ─── */}
          <View style={sharedStyles.rowSpaced}>
            <View style={sharedStyles.row}>
              {dream.isLucidDream && (
                <View style={styles.lucidBadge}>
                  <Text style={styles.lucidBadgeText}>Lucide</Text>
                </View>
              )}
              <View style={[styles.typeBadge, styles[`type_${dream.dreamType}`] || styles.type_neutral]}>
                <Text style={styles.typeBadgeText}>
                  {dream.dreamType === "nightmare" ? "Cauchemar"
                    : dream.dreamType === "dream" ? "Rêve"
                    : "Ordinaire"}
                </Text>
              </View>
            </View>
            {dream.dateTime ? (
              <Text style={sharedStyles.dreamCardMeta}>{dream.dateTime}</Text>
            ) : null}
          </View>

          {/* ─── Texte du rêve ─── */}
          <Text style={sharedStyles.dreamCardTitle} numberOfLines={2}>
            {dream.dreamText}
          </Text>

          {/* ─── Métadonnées ─── */}
          <View style={styles.metaRow}>
            {dream.emotionBefore ? (
              <Text style={sharedStyles.caption}>😴 {dream.emotionBefore}</Text>
            ) : null}
            {dream.emotionAfter ? (
              <Text style={sharedStyles.caption}>🌅 {dream.emotionAfter}</Text>
            ) : null}
            {dream.sleepQuality ? (
              <Text style={sharedStyles.caption}>💤 {dream.sleepQuality}</Text>
            ) : null}
          </View>

          {/* ─── Personnages ─── */}
          {dream.characters?.filter(Boolean).length > 0 && (
            <View style={{ marginTop: spacing.xs }}>
              <Text style={sharedStyles.fieldLabel}>Personnages</Text>
              <View style={sharedStyles.tagsRow}>
                {dream.characters.filter(Boolean).map((c: string, i: number) => (
                  <View key={i} style={sharedStyles.tag}>
                    <Text style={sharedStyles.tagText}>{c}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* ─── Tags ─── */}
          {dream.tags?.filter(Boolean).length > 0 && (
            <View style={{ marginTop: spacing.xs }}>
              <View style={sharedStyles.tagsRow}>
                {dream.tags.filter(Boolean).map((tag: string, i: number) => (
                  <View key={i} style={sharedStyles.tagPrimary}>
                    <Text style={sharedStyles.tagPrimaryText}>#{tag}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* ─── Actions ─── */}
          <View style={sharedStyles.dreamCardActions}>
            <Button
              mode="text"
              onPress={() => deleteDream(dream.id)}
              textColor={colors.error}
              compact
            >
              Supprimer
            </Button>
            <Button
              mode="contained"
              onPress={() => router.push(`/EditDream/${dream.id}`)}
              buttonColor={colors.primary}
              textColor={colors.textOnPrimary}
              compact
              style={styles.editButton}
            >
              Modifier
            </Button>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  searchOutline: {
    borderRadius: radius.round,
    borderColor: colors.border,
  },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
    marginTop: spacing.xs,
    marginBottom: spacing.xs,
  },
  lucidBadge: {
    backgroundColor: colors.primaryLight,
    borderRadius: radius.round,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    marginRight: spacing.xs,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  lucidBadgeText: {
    fontSize: typography.xs,
    fontWeight: typography.semibold,
    color: colors.primaryDark,
  },
  typeBadge: {
    borderRadius: radius.round,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
  },
  typeBadgeText: {
    fontSize: typography.xs,
    fontWeight: typography.medium,
  },
  type_nightmare: {
    backgroundColor: "#FAD5E0",
    borderWidth: 1,
    borderColor: colors.accent,
  },
  type_dream: {
    backgroundColor: colors.secondaryLight,
    borderWidth: 1,
    borderColor: colors.secondary,
  },
  type_neutral: {
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
  },
  editButton: {
    borderRadius: radius.round,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: spacing.xxxl,
    gap: spacing.sm,
  },
  emptyIcon: {
    fontSize: 36,
    color: colors.textMuted,
  },
  emptyTitle: {
    fontSize: typography.lg,
    fontWeight: typography.medium,
    color: colors.textSecondary,
  },
  emptySubtitle: {
    fontSize: typography.sm,
    color: colors.textMuted,
    textAlign: "center",
  },
});

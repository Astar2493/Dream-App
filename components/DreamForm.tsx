// components/DreamForm.tsx

import React from "react";
import { Text, StyleSheet, View } from "react-native";
import {
  Button,
  Checkbox,
  Divider,
  SegmentedButtons,
  TextInput,
} from "react-native-paper";
import { useDreamForm } from "../hooks/useDreamForm";
import { sharedStyles } from "../styles/shared";
import { colors, spacing, radius } from "../styles/theme";

export default function DreamForm() {
  const {
    dreamText, setDreamText,
    isLucidDream, setIsLucidDream,
    dreamType, setDreamType,
    dreamLocation, setDreamLocation,
    dreamClarity, setDreamClarity,
    hashtag3, setHashtag3,
    characters,
    emotionBefore, setEmotionBefore,
    emotionAfter, setEmotionAfter,
    emotionalIntensity, setEmotionalIntensity,
    tags, setTags,
    sleepQuality, setSleepQuality,
    personalMeaning, setPersonalMeaning,
    dreamTone, setDreamTone,
    dateTime, setDateTime,
    addCharacterField,
    updateCharacter,
    removeCharacter,
    handleDreamSubmission,
    clearAllDreams,
  } = useDreamForm();

  return (
    <View style={sharedStyles.screen}>

      {/* ─── Texte du rêve ─── */}
      <TextInput
        label="Rêve"
        value={dreamText}
        onChangeText={setDreamText}
        mode="outlined"
        multiline
        numberOfLines={6}
        style={sharedStyles.input}
        outlineStyle={styles.inputOutline}
        activeOutlineColor={colors.primary}
      />

      <TextInput
        label="Date et heure du rêve"
        value={dateTime}
        onChangeText={setDateTime}
        mode="outlined"
        placeholder="ex: 22/03/2026 08:30"
        style={sharedStyles.input}
        outlineStyle={styles.inputOutline}
        activeOutlineColor={colors.primary}
      />

      {/* ─── Personnages ─── */}
      <View style={sharedStyles.card}>
        <Text style={sharedStyles.sectionHeader}>Personnages</Text>
        {characters.map((character, index) => (
          <View key={index}>
            <TextInput
              label={`Personnage ${index + 1}`}
              value={character}
              onChangeText={(text) => updateCharacter(text, index)}
              mode="outlined"
              style={[sharedStyles.input, { marginBottom: spacing.xs }]}
              outlineStyle={styles.inputOutline}
              activeOutlineColor={colors.primary}
            />
            {characters.length > 1 && (
              <Button
                mode="text"
                onPress={() => removeCharacter(index)}
                textColor={colors.error}
                style={sharedStyles.buttonLink}
              >
                Supprimer
              </Button>
            )}
          </View>
        ))}
        <Button
          mode="outlined"
          onPress={addCharacterField}
          style={sharedStyles.buttonSecondary}
          textColor={colors.primary}
        >
          + Ajouter un personnage
        </Button>
      </View>

      {/* ─── Détails du rêve ─── */}
      <View style={sharedStyles.card}>
        <Text style={sharedStyles.sectionHeader}>Détails</Text>

        <TextInput
          label="Lieu du rêve"
          value={dreamLocation}
          onChangeText={setDreamLocation}
          mode="outlined"
          style={sharedStyles.input}
          outlineStyle={styles.inputOutline}
          activeOutlineColor={colors.primary}
        />

        <TextInput
          label="Clarté du rêve /5"
          value={dreamClarity}
          onChangeText={setDreamClarity}
          mode="outlined"
          keyboardType="numeric"
          style={sharedStyles.input}
          outlineStyle={styles.inputOutline}
          activeOutlineColor={colors.primary}
        />
        {parseInt(dreamClarity) > 5 && (
          <Text style={sharedStyles.errorText}>La valeur doit être inférieure ou égale à 5</Text>
        )}
      </View>

      {/* ─── Émotions ─── */}
      <View style={sharedStyles.card}>
        <Text style={sharedStyles.sectionHeader}>Émotions</Text>

        <TextInput
          label="État émotionnel avant le rêve"
          value={emotionBefore}
          onChangeText={setEmotionBefore}
          mode="outlined"
          style={sharedStyles.input}
          outlineStyle={styles.inputOutline}
          activeOutlineColor={colors.primary}
        />

        <TextInput
          label="État émotionnel après le rêve"
          value={emotionAfter}
          onChangeText={setEmotionAfter}
          mode="outlined"
          style={sharedStyles.input}
          outlineStyle={styles.inputOutline}
          activeOutlineColor={colors.primary}
        />

        <TextInput
          label="Intensité émotionnelle /5"
          value={emotionalIntensity}
          keyboardType="numeric"
          onChangeText={setEmotionalIntensity}
          mode="outlined"
          style={sharedStyles.input}
          outlineStyle={styles.inputOutline}
          activeOutlineColor={colors.primary}
        />
      </View>

      {/* ─── Tags ─── */}
      <TextInput
        label="Tags ou mots-clés (séparés par des virgules)"
        value={tags}
        onChangeText={setTags}
        mode="outlined"
        style={sharedStyles.input}
        outlineStyle={styles.inputOutline}
        activeOutlineColor={colors.primary}
      />

      {/* ─── Qualité du sommeil ─── */}
      <View style={sharedStyles.card}>
        <Text style={sharedStyles.sectionHeader}>Qualité du sommeil</Text>
        <SegmentedButtons
          value={sleepQuality}
          onValueChange={setSleepQuality}
          style={styles.segmented}
          buttons={[
            { value: "mauvaise", label: "Mauvaise", style: styles.segmentBtn },
            { value: "moyenne", label: "Moyenne", style: styles.segmentBtn },
            { value: "bonne", label: "Bonne", style: styles.segmentBtn },
          ]}
        />
      </View>

      {/* ─── Signification ─── */}
      <TextInput
        label="Signification personnelle"
        value={personalMeaning}
        onChangeText={setPersonalMeaning}
        mode="outlined"
        multiline
        numberOfLines={4}
        style={sharedStyles.input}
        outlineStyle={styles.inputOutline}
        activeOutlineColor={colors.primary}
      />

      {/* ─── Tonalité ─── */}
      <View style={sharedStyles.card}>
        <Text style={sharedStyles.sectionHeader}>Tonalité du rêve</Text>
        <SegmentedButtons
          value={dreamTone}
          onValueChange={setDreamTone}
          style={styles.segmented}
          buttons={[
            { value: "positive", label: "Positive", style: styles.segmentBtn },
            { value: "negative", label: "Négative", style: styles.segmentBtn },
            { value: "neutral", label: "Neutre", style: styles.segmentBtn },
          ]}
        />
      </View>

      {/* ─── Rêve lucide ─── */}
      <View style={sharedStyles.checkboxContainer}>
        <Checkbox.Item
          label="Rêve Lucide"
          status={isLucidDream ? "checked" : "unchecked"}
          onPress={() => setIsLucidDream(!isLucidDream)}
          color={colors.primary}
          labelStyle={{ color: colors.textPrimary }}
        />
      </View>

      {/* ─── Type de rêve ─── */}
      <View style={sharedStyles.card}>
        <Text style={sharedStyles.sectionHeader}>Type de rêve</Text>
        <SegmentedButtons
          value={dreamType}
          onValueChange={setDreamType}
          style={styles.segmented}
          buttons={[
            { value: "nightmare", label: "Cauchemar", style: styles.segmentBtn },
            { value: "dream", label: "Rêve", style: styles.segmentBtn },
            { value: "neutral", label: "Ordinaire", style: styles.segmentBtn },
          ]}
        />
      </View>

      <Divider style={sharedStyles.divider} />

      {/* ─── Actions ─── */}
      <Button
        mode="contained"
        onPress={handleDreamSubmission}
        style={sharedStyles.buttonPrimary}
        buttonColor={colors.primary}
        textColor={colors.textOnPrimary}
      >
        Enregistrer le rêve
      </Button>

      <Button
        mode="outlined"
        onPress={clearAllDreams}
        style={sharedStyles.buttonDanger}
        textColor={colors.error}
      >
        Supprimer tous les rêves
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  inputOutline: {
    borderRadius: radius.md,
    borderColor: colors.border,
  },
  segmented: {
    borderRadius: radius.round,
  },
  segmentBtn: {
    borderRadius: radius.round,
  },
});

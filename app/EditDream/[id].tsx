import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { ScrollView, TextInput, View, Text, Switch } from "react-native";
import { Button, SegmentedButtons } from "react-native-paper";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function EditDream() {
  const { id } = useLocalSearchParams();
  const [dream, setDream] = useState(null);
  const [dateTime, setDateTime] = useState("");

  const isValidDateTime = (value) => {
    const regex = /^(\d{2})\/(\d{2})\/(\d{4}) (\d{2}):(\d{2})$/;
    return regex.test(value);
  };

  useEffect(() => {
    const fetchDream = async () => {
      const data = await AsyncStorage.getItem("dreamFormDataArray");
      const dreams = data ? JSON.parse(data) : [];
      const dreamToEdit = dreams.find((d) => d.id === id);
      if (dreamToEdit) {
        setDream(dreamToEdit);
        setDateTime(dreamToEdit.dateTime || "");
      }
    };
    fetchDream();
  }, [id]);

  if (!dream) return <Text>Chargement...</Text>;

  const saveDream = async () => {
    if (dateTime !== "" && !isValidDateTime(dateTime)) {
      alert("Format date invalide");
      return;
    }

    const data = await AsyncStorage.getItem("dreamFormDataArray");
    const dreams = data ? JSON.parse(data) : [];

    const updatedDreams = dreams.map((d) =>
      d.id === id ? { ...dream, dateTime: dateTime || null } : d,
    );

    await AsyncStorage.setItem(
      "dreamFormDataArray",
      JSON.stringify(updatedDreams),
    );

    alert("Rêve sauvegardé !");
  };

  return (
    <ScrollView style={{ padding: 16 }}>
      {/* ===== RÊVE ===== */}
      <Text>Rêve</Text>
      <TextInput
        value={dream.dreamText}
        onChangeText={(text) => setDream({ ...dream, dreamText: text })}
        multiline
        style={{ borderWidth: 1, marginBottom: 12, padding: 8 }}
      />

      <Text>Date et heure (JJ/MM/AAAA HH:mm)</Text>
      <TextInput
        value={dateTime}
        onChangeText={setDateTime}
        placeholder="Ex: 22/03/2026 14:30"
        style={{ borderWidth: 1, marginBottom: 12, padding: 8 }}
      />

      {dateTime !== "" && !isValidDateTime(dateTime) && (
        <Text style={{ color: "red", marginBottom: 10 }}>Format invalide</Text>
      )}

      {/* ===== PERSONNAGES ===== */}
      <Text>Personnages (séparés par des virgules)</Text>
      <TextInput
        value={dream.characters?.join(", ") || ""}
        onChangeText={(text) =>
          setDream({
            ...dream,
            characters: text.split(",").map((c) => c.trim()),
          })
        }
        style={{ borderWidth: 1, marginBottom: 12, padding: 8 }}
      />

      {/* ===== HASHTAGS ===== */}
      <Text>Hashtags</Text>
      <TextInput
        value={dream.hashtags?.map((h) => h.label).join(", ") || ""}
        onChangeText={(text) =>
          setDream({
            ...dream,
            hashtags: text.split(",").map((label, i) => ({
              id: `hashtag-${i}`,
              label: label.trim(),
            })),
          })
        }
        style={{ borderWidth: 1, marginBottom: 12, padding: 8 }}
      />

      {/* ===== ÉMOTIONS ===== */}
      <Text>Émotion avant</Text>
      <TextInput
        value={dream.emotionBefore || ""}
        onChangeText={(text) => setDream({ ...dream, emotionBefore: text })}
        style={{ borderWidth: 1, marginBottom: 12, padding: 8 }}
      />

      <Text>Émotion après</Text>
      <TextInput
        value={dream.emotionAfter || ""}
        onChangeText={(text) => setDream({ ...dream, emotionAfter: text })}
        style={{ borderWidth: 1, marginBottom: 12, padding: 8 }}
      />

      <Text>Intensité (1 à 5)</Text>
      <TextInput
        value={dream.emotionalIntensity?.toString() || ""}
        keyboardType="numeric"
        onChangeText={(text) =>
          setDream({
            ...dream,
            emotionalIntensity: parseInt(text) || 0,
          })
        }
        style={{ borderWidth: 1, marginBottom: 12, padding: 8 }}
      />

      {/* ===== TAGS ===== */}
      <Text>Mots-clés</Text>
      <TextInput
        value={dream.tags?.join(", ") || ""}
        onChangeText={(text) =>
          setDream({
            ...dream,
            tags: text.split(",").map((t) => t.trim()),
          })
        }
        style={{ borderWidth: 1, marginBottom: 12, padding: 8 }}
      />

      {/* ===== SOMMEIL ===== */}
      <Text>Qualité du sommeil</Text>
      <SegmentedButtons
        value={dream.sleepQuality}
        onValueChange={(val) => setDream({ ...dream, sleepQuality: val })}
        buttons={[
          { value: "mauvaise", label: "Mauvaise" },
          { value: "moyenne", label: "Moyenne" },
          { value: "bonne", label: "Bonne" },
        ]}
        style={{ marginBottom: 16 }}
      />

      {/* ===== SIGNIFICATION ===== */}
      <Text>Signification personnelle</Text>
      <TextInput
        value={dream.personalMeaning || ""}
        multiline
        onChangeText={(text) => setDream({ ...dream, personalMeaning: text })}
        style={{ borderWidth: 1, marginBottom: 12, padding: 8 }}
      />

      {/* ===== TONALITÉ ===== */}
      <Text>Tonalité du rêve</Text>
      <SegmentedButtons
        value={dream.dreamTone}
        onValueChange={(val) => setDream({ ...dream, dreamTone: val })}
        buttons={[
          { value: "positive", label: "Positive" },
          { value: "negative", label: "Négative" },
          { value: "neutral", label: "Neutre" },
        ]}
        style={{ marginBottom: 16 }}
      />

      {/* ===== LUCIDE ===== */}
      <View
        style={{ flexDirection: "row", alignItems: "center", marginBottom: 16 }}
      >
        <Text style={{ marginRight: 10 }}>Rêve lucide</Text>
        <Switch
          value={dream.isLucidDream}
          onValueChange={(val) => setDream({ ...dream, isLucidDream: val })}
        />
      </View>

      {/* ===== TYPE ===== */}
      <Text>Type de rêve</Text>
      <SegmentedButtons
        value={dream.dreamType}
        onValueChange={(val) => setDream({ ...dream, dreamType: val })}
        buttons={[
          { value: "dream", label: "Rêve" },
          { value: "nightmare", label: "Cauchemar" },
          { value: "neutral", label: "Ordinaire" },
        ]}
        style={{ marginBottom: 20 }}
      />

      <Button mode="contained" onPress={saveDream}>
        Sauvegarder
      </Button>
    </ScrollView>
  );
}

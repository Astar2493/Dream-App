// hooks/useDreamForm.ts

import { useState } from "react";
import { saveDream, clearAllDreams } from "../utils/dreamStorage";
import { isValidDateTime } from "../utils/validation";

const INITIAL_STATE = {
  dreamText: "",
  isLucidDream: false,
  dreamType: "neutral",
  dreamLocation: "",
  dreamClarity: "0",
  hashtag3: "",
  emotionBefore: "",
  emotionAfter: "",
  emotionalIntensity: "0",
  tags: "",
  sleepQuality: "bonne",
  personalMeaning: "",
  dreamTone: "neutral",
  dateTime: "",
};

export const useDreamForm = () => {
  const [dreamText, setDreamText] = useState(INITIAL_STATE.dreamText);
  const [isLucidDream, setIsLucidDream] = useState(INITIAL_STATE.isLucidDream);
  const [dreamType, setDreamType] = useState(INITIAL_STATE.dreamType);
  const [dreamLocation, setDreamLocation] = useState(INITIAL_STATE.dreamLocation);
  const [dreamClarity, setDreamClarity] = useState(INITIAL_STATE.dreamClarity);
  const [hashtag3, setHashtag3] = useState(INITIAL_STATE.hashtag3);
  const [characters, setCharacters] = useState([""]);
  const [emotionBefore, setEmotionBefore] = useState(INITIAL_STATE.emotionBefore);
  const [emotionAfter, setEmotionAfter] = useState(INITIAL_STATE.emotionAfter);
  const [emotionalIntensity, setEmotionalIntensity] = useState(INITIAL_STATE.emotionalIntensity);
  const [tags, setTags] = useState(INITIAL_STATE.tags);
  const [sleepQuality, setSleepQuality] = useState(INITIAL_STATE.sleepQuality);
  const [personalMeaning, setPersonalMeaning] = useState(INITIAL_STATE.personalMeaning);
  const [dreamTone, setDreamTone] = useState(INITIAL_STATE.dreamTone);
  const [dateTime, setDateTime] = useState(INITIAL_STATE.dateTime);

  // --- Gestion des personnages ---

  const addCharacterField = () => setCharacters((prev) => [...prev, ""]);

  const updateCharacter = (text: string, index: number) => {
    setCharacters((prev) => {
      const updated = [...prev];
      updated[index] = text;
      return updated;
    });
  };

  const removeCharacter = (indexToRemove: number) => {
    setCharacters((prev) => prev.filter((_, i) => i !== indexToRemove));
  };

  // --- Réinitialisation ---

  const resetForm = () => {
    setDreamText(INITIAL_STATE.dreamText);
    setIsLucidDream(INITIAL_STATE.isLucidDream);
    setDreamType(INITIAL_STATE.dreamType);
    setDreamLocation(INITIAL_STATE.dreamLocation);
    setDreamClarity(INITIAL_STATE.dreamClarity);
    setHashtag3(INITIAL_STATE.hashtag3);
    setCharacters([""]);
    setEmotionBefore(INITIAL_STATE.emotionBefore);
    setEmotionAfter(INITIAL_STATE.emotionAfter);
    setEmotionalIntensity(INITIAL_STATE.emotionalIntensity);
    setTags(INITIAL_STATE.tags);
    setSleepQuality(INITIAL_STATE.sleepQuality);
    setPersonalMeaning(INITIAL_STATE.personalMeaning);
    setDreamTone(INITIAL_STATE.dreamTone);
    setDateTime(INITIAL_STATE.dateTime);
  };

  // --- Soumission ---

  const handleDreamSubmission = async () => {
    if (!dreamText) {
      alert("Le champ rêve est obligatoire");
      return;
    }
    if (dateTime !== "" && !isValidDateTime(dateTime)) {
      alert("Format de date invalide (JJ/MM/AAAA HH:mm)");
      return;
    }

    try {
      await saveDream({
        dreamText,
        isLucidDream,
        dateTime,
        characters,
        dreamType,
        dreamLocation,
        dreamClarity,
        hashtag3,
        emotionBefore,
        emotionAfter,
        emotionalIntensity,
        tags: tags.split(",").map((t) => t.trim()),
        sleepQuality,
        personalMeaning,
        dreamTone,
      });
      resetForm();
    } catch (error) {
      console.error("Erreur lors de la sauvegarde des données:", error);
    }
  };

  return {
    // States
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
    // Handlers
    addCharacterField,
    updateCharacter,
    removeCharacter,
    handleDreamSubmission,
    clearAllDreams,
  };
};

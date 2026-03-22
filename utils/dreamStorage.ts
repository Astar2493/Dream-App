// utils/dreamStorage.ts

import AsyncStorage from "@react-native-async-storage/async-storage";
import uuid from "react-native-uuid";
import { findHashtagIdByLabel } from "./hashtagUtils";

export interface DreamEntry {
  dreamText: string;
  isLucidDream: boolean;
  dateTime: string;
  characters: string[];
  dreamType: string;
  dreamLocation: string;   // ancien hashtag1
  dreamClarity: string;    // ancien hashtag2
  hashtag3: string;        // à renommer selon votre usage futur
  emotionBefore: string;
  emotionAfter: string;
  emotionalIntensity: string;
  tags: string[];
  sleepQuality: string;
  personalMeaning: string;
  dreamTone: string;
}

/**
 * Sauvegarde un rêve dans AsyncStorage.
 * Génère un UUID et résout les IDs des hashtags automatiquement.
 */
export const saveDream = async (dream: DreamEntry): Promise<void> => {
  const existingData = await AsyncStorage.getItem("dreamFormDataArray");
  const formDataArray = existingData ? JSON.parse(existingData) : [];

  const [locationId, clarityId, hashtag3Id] = await Promise.all([
    findHashtagIdByLabel(dream.dreamLocation),
    findHashtagIdByLabel(dream.dreamClarity),
    findHashtagIdByLabel(dream.hashtag3),
  ]);

  formDataArray.push({
    id: uuid.v4(),
    ...dream,
    hashtags: [
      { id: locationId, label: dream.dreamLocation },
      { id: clarityId, label: dream.dreamClarity },
      { id: hashtag3Id, label: dream.hashtag3 },
    ],
  });

  await AsyncStorage.setItem("dreamFormDataArray", JSON.stringify(formDataArray));
};

/**
 * Supprime tous les rêves du stockage local.
 */
export const clearAllDreams = async (): Promise<void> => {
  await AsyncStorage.clear();
};

/**
 * Récupère tous les rêves depuis AsyncStorage.
 */
export const fetchDreams = async (): Promise<DreamEntry[]> => {
  const data = await AsyncStorage.getItem("dreamFormDataArray");
  return data ? JSON.parse(data) : [];
};

/**
 * Supprime un rêve par son ID et retourne la liste mise à jour.
 */
export const deleteDreamById = async (id: string, currentDreams: DreamEntry[]): Promise<DreamEntry[]> => {
  const updated = currentDreams.filter((dream: any) => dream.id !== id);
  await AsyncStorage.setItem("dreamFormDataArray", JSON.stringify(updated));
  return updated;
};

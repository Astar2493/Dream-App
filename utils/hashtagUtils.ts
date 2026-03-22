// utils/hashtagUtils.ts

import AsyncStorage from "@react-native-async-storage/async-storage";

/**
 * Recherche l'ID d'un hashtag existant par son label dans AsyncStorage.
 * Si le hashtag n'existe pas encore, génère un nouvel ID unique.
 */
export const findHashtagIdByLabel = async (hashtag: string): Promise<string | null> => {
  try {
    const existingDreams = await AsyncStorage.getItem("dreamFormDataArray");
    const dreamsData = existingDreams ? JSON.parse(existingDreams) : [];

    for (const dream of dreamsData) {
      for (const hashtagKey in dream.hashtags) {
        const hashtagStored = dream.hashtags[hashtagKey];
        if (hashtagStored.label === hashtag) {
          return hashtagStored.id;
        }
      }
    }

    // Hashtag non trouvé → nouvel ID
    return `hashtag-${Math.random().toString(36).substr(2, 9)}`;
  } catch (error) {
    console.error("Erreur lors de la gestion des hashtags:", error);
    return null;
  }
};

// hooks/useDreamList.ts

import { useCallback, useEffect, useState } from "react";
import { useFocusEffect } from "expo-router";
import { fetchDreams, deleteDreamById } from "../utils/dreamStorage";
import { filterDreams } from "../utils/dreamSearch";

export const useDreamList = () => {
  const [dreams, setDreams] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [filteredDreams, setFilteredDreams] = useState([]);

  // Chargement initial
  useEffect(() => {
    loadDreams();
  }, []);

  // Rechargement à chaque fois que l'écran est focus
  useFocusEffect(
    useCallback(() => {
      loadDreams();
      return () => console.log("Route unfocused");
    }, []),
  );

  // Filtrage réactif au texte de recherche ou à la liste
  useEffect(() => {
    setFilteredDreams(filterDreams(dreams, searchText));
  }, [searchText, dreams]);

  const loadDreams = async () => {
    try {
      const data = await fetchDreams();
      setDreams(data);
    } catch (error) {
      console.error("Erreur lors de la récupération des données:", error);
    }
  };

  const deleteDream = async (id: string) => {
    try {
      const updated = await deleteDreamById(id, dreams);
      setDreams(updated);
    } catch (error) {
      console.error("Erreur lors de la suppression du rêve:", error);
    }
  };

  return {
    filteredDreams,
    searchText,
    setSearchText,
    deleteDream,
  };
};

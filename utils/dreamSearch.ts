// utils/dreamSearch.ts

/**
 * Filtre une liste de rêves selon un texte de recherche.
 * Cherche dans : texte, personnages, tags, hashtags, émotions,
 * lucidité, type de rêve, qualité du sommeil, tonalité.
 */
export const filterDreams = (dreams: any[], searchText: string): any[] => {
  const search = searchText.toLowerCase();

  return dreams.filter((dream) =>
    dream.dreamText?.toLowerCase().includes(search) ||
    dream.characters?.some((c: string) => c.toLowerCase().includes(search)) ||
    dream.tags?.some((tag: string) => tag.toLowerCase().includes(search)) ||
    dream.hashtags?.some((h: any) => h.label.toLowerCase().includes(search)) ||
    dream.emotionBefore?.toLowerCase().includes(search) ||
    dream.emotionAfter?.toLowerCase().includes(search) ||
    (dream.isLucidDream && "lucide".includes(search)) ||
    (!dream.isLucidDream && "non lucide".includes(search)) ||
    (dream.dreamType === "dream" && "rêve".includes(search)) ||
    (dream.dreamType === "nightmare" && "cauchemar".includes(search)) ||
    (dream.dreamType === "neutral" && "neutre".includes(search)) ||
    dream.sleepQuality?.toLowerCase().includes(search) ||
    dream.dreamTone?.toLowerCase().includes(search)
  );
};

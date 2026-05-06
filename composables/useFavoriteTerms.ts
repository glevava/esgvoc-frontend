import { useLocalStorage } from "@vueuse/core";

export function useFavoriteTerms() {
  const favoriteTerms = useLocalStorage<string[]>("favoriteTerms", []);

  function isFavorite(termUid: string) {
    return favoriteTerms.value.includes(termUid);
  }

  function toggleFavorite(termUid: string) {
    const termIndex = favoriteTerms.value.indexOf(termUid);
    if (termIndex >= 0) {
      favoriteTerms.value.splice(termIndex, 1);
    } else {
      favoriteTerms.value.push(termUid);
    }
  }

  return {
    favoriteTerms,
    isFavorite,
    toggleFavorite,
  };
}

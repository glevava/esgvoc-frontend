export type DisplayedTerms = "All" | "Suggested" | "Favorites";

export const useDisplayedTermsStore = defineStore("displayedTerms", () => {
  const router = useRouter();
  const route = useRoute();

  function setDisplayedTerms(value: string) {
    router.replace({
      query: {
        ...route.query,
        displayedTerms: value,
      },
    });
  }

  const displayedTerms = computed((): DisplayedTerms => {
    const viewBy = route.query.displayedTerms;
    if (viewBy === "All" || viewBy === "Suggested" || viewBy === "Favorites") {
      return viewBy;
    } else {
      return "All";
    }
  });
  return { displayedTerms, setDisplayedTerms };
});

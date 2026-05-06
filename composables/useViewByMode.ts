export type ViewByMode = "union" | "intersection";

export const useViewByModeStore = defineStore("viewByMode", () => {
  const router = useRouter();
  const route = useRoute();

  function setViewByMode(value: ViewByMode) {
    router.replace({
      query: {
        ...route.query,
        viewBy: value,
      },
    });
  }
  const viewByMode = computed(() => {
    const viewBy = route.query.viewBy;
    if (viewBy === "union" || viewBy === "intersection") {
      return viewBy;
    } else {
      return "union";
    }
  });
  return { viewByMode, setViewByMode };
});

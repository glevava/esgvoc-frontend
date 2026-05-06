export const useSelectedProjectsStore = defineStore("selectedProjects", () => {
  const route = useRoute();
  const router = useRouter();

  const selectedProjects = computed(() => {
    const queryProjects = route.query.projects;
    if (typeof queryProjects === "string") {
      return [queryProjects];
    } else if (queryProjects == null) {
      return [];
    }
    return queryProjects as string[];
  });

  function setSelectedProjects(newSelectedProjects: string[]) {
    router.push({
      query: {
        ...route.query,
        projects: newSelectedProjects,
      },
    });
  }

  return { selectedProjects, setSelectedProjects };
});

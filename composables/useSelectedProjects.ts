export function useSelectedProjects() {
  const selectedProjectsStore = useSelectedProjectsStore();
  const { selectedProjects } = storeToRefs(selectedProjectsStore);
  return selectedProjects;
}

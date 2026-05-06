<script setup lang="ts">
import type { AppConfig } from "~/shared/config";

const appConfig = inject<AppConfig>("appConfig");
const projectsConfig = appConfig!.projects;

const { data: projects } = await useFetch<string[]>(() => `/api/projects`);

const selecetdProjectsStore = useSelectedProjectsStore();
const { selectedProjects } = storeToRefs(selecetdProjectsStore);

const model = computed({
  get() {
    return selectedProjects.value;
  },
  set(newSelected: string[]) {
    if (!projects.value) {
      return;
    }
    selecetdProjectsStore.setSelectedProjects(
      newSelected.filter((p) => projects.value!.includes(p)),
    );
  },
});
</script>

<template>
  <v-chip-group
    v-model="model"
    multiple
    variant="outlined"
    filter
    base-color="black"
    :mobile="false"
  >
    <v-chip
      v-for="project in projects"
      :key="project"
      :text="projectsConfig[project].label"
      :color="projectsConfig[project].color"
      :value="project"
    />
  </v-chip-group>
</template>

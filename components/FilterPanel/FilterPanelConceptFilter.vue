<script lang="ts" setup>
import { useSelectedProjects } from "~/composables/useSelectedProjects";

const router = useRouter();
const route = useRoute();

const selectedProjects = useSelectedProjects();
const vocabularyStore = useVocabularyStore();
const { concepts: rawConcepts } = storeToRefs(vocabularyStore);
const viewByModeStore = useViewByModeStore();
const { viewByMode } = storeToRefs(viewByModeStore);
const concepts = computed(() =>
  rawConcepts.value.map((c) => ({
    ...c,
    disabled: !matchesSelectedProjects(
      c.projects,
      selectedProjects.value,
      viewByMode.value,
    ),
  })),
);

const urlValue = route.query.selectedConcepts;
const initialSelectedConcepts: string[] = [];
if (urlValue) {
  if (typeof urlValue === "string") {
    initialSelectedConcepts.push(urlValue);
  } else {
    for (const v of urlValue) {
      if (v) {
        initialSelectedConcepts.push(v);
      }
    }
  }
}

const selectedConcepts = ref<string[]>(initialSelectedConcepts);

watch(selectedConcepts, (newSelectedConcepts) => {
  router.push({
    query: {
      ...route.query,
      selectedConcepts: newSelectedConcepts,
    },
  });
});
</script>

<template>
  <v-select
    v-model="selectedConcepts"
    :hide-details="true"
    prepend-inner-icon="mdi-filter"
    label="Concepts"
    variant="outlined"
    rounded="lg"
    density="compact"
    multiple
    item-title="id"
    :items="concepts"
    item-props
    clearable
    persistent-clear
  >
    <template #selection="{ item: _item, index }">
      <p v-if="index === 0">{{ selectedConcepts.length }} selected</p></template
    >
  </v-select>
</template>

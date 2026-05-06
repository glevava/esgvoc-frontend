<script setup lang="ts">
import type { AppConfig } from "~/shared/config";
import type { TermDescriptor } from "~/shared/types";
const { term, showConcept = false } = defineProps<{
  term?: TermDescriptor;
  showConcept?: boolean;
}>();
const { projects: projectsConfig } = inject<AppConfig>("appConfig")!;
const { isFavorite } = useFavoriteTerms();
</script>

<template>
  <div v-if="term !== undefined" class="termTitle">
    <v-icon
      v-if="isFavorite(term.uid)"
      icon="mdi-bookmark"
      size="0.75em"
    ></v-icon>
    <v-icon
      v-if="term.suggested"
      icon="mdi-star"
      color="#CB912F"
      size="0.75em"
    ></v-icon>
    <span v-if="showConcept" class="conceptId">{{ term.type }} / </span>
    <span class="termId">{{ term.id }} </span>
    <div
      v-for="project in term.projects"
      :key="project"
      class="termDot"
      :style="{
        backgroundColor: projectsConfig[project].color,
      }"
    ></div>
  </div>
  <div v-else>Unable to render term.</div>
</template>

<style scoped>
.termTitle {
  display: flex;
  gap: 0.1em;
  align-items: center;
}

.conceptId {
  color: grey;
  font-weight: 700;
}

.termId {
  font-weight: 700;
}

.termDot {
  width: 0.5em;
  height: 0.5em;
  border-radius: 50%;
}
</style>

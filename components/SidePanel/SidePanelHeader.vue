<script setup lang="ts">
import type { GraphInstance } from "~/shared/types";

const route = useRoute();
const graph = inject<Ref<GraphInstance | null>>("graph")!;

const conceptId = computed(() =>
  decodeURIComponent(route.params.conceptId as string),
);
const termId = computed(() =>
  route.params.termId
    ? decodeURIComponent(route.params.termId as string)
    : undefined,
);
const vocabularyStore = useVocabularyStore();
const { termsByConcept } = storeToRefs(vocabularyStore);
const term = computed(() =>
  termId.value ? termsByConcept.value[conceptId.value][termId.value] : null,
);
const { isFavorite, toggleFavorite } = useFavoriteTerms();
</script>

<template>
  <div id="sidePanelHeader">
    <div style="flex: 1; display: flex; gap: 1rem">
      <v-btn
        v-if="termId"
        :active="false"
        density="compact"
        :to="{
          path: `/concept/${encodeURIComponent(conceptId)}`,
          query: route.query,
        }"
        title="Go to parent concept"
        icon="mdi-chevron-left"
        variant="elevated"
        nuxt
        elevation="1"
      />
      <div class="expander" />
      <v-btn
        density="compact"
        icon="mdi-crosshairs"
        variant="flat"
        title="Find in the graph"
        @click="() => graph?.centerOnNode()"
      />
      <v-btn
        v-if="term !== null"
        density="compact"
        :icon="isFavorite(term.uid) ? 'mdi-bookmark' : 'mdi-bookmark-outline'"
        :title="isFavorite(term.uid) ? 'Remove bookmark' : 'Bookmark this term'"
        variant="flat"
        @click="() => toggleFavorite(term!.uid!)"
      />
      <v-btn
        :active="false"
        :to="{ path: '/', query: route.query }"
        title="Close panel"
        density="compact"
        icon="mdi-close"
        variant="elevated"
        nuxt
        elevation="1"
      />
    </div>
  </div>
</template>

<style scoped>
#sidePanelHeader {
  display: flex;
  gap: 1rem;
}

.expander {
  flex: 1;
}

v-btn {
  color: initial;
}
</style>

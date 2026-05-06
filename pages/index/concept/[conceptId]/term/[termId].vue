<script setup lang="ts">
import _ from "lodash";
import { computed } from "vue";
import type { EsgVocTerm } from "~/shared/esgvoc";

const route = useRoute();

type TabModel = "term" | "other_projects" | "related_terms";

const tab: Ref<TabModel> = ref("term");

const conceptId = computed(() =>
  decodeURIComponent(route.params.conceptId as string),
);
const termId = computed(() =>
  decodeURIComponent(route.params.termId as string),
);

const vocabularyStore = useVocabularyStore();
const { termsByConcept } = storeToRefs(vocabularyStore);
const vocTerm = computed(
  () => termsByConcept.value[conceptId.value][termId.value],
);

const { data: universeTerm, status } = await useFetch<EsgVocTerm>(
  () => `/api${generateTermUrl(vocTerm.value)}`,
  { lazy: true },
);
useHead({ title: termId.value });
</script>

<template>
  <SidePanelSheet>
    <SidePanelHeader />
    <side-panel-title><term-title :term="vocTerm" /></side-panel-title>
    <v-progress-linear v-if="status === 'pending'" indeterminate />
    <p v-else-if="universeTerm === null">Error</p>
    <div v-else class="term-container">
      <v-tabs v-model="tab" :fixed-tabs="true">
        <v-tab value="term">Term </v-tab>
        <v-tab value="other_projects">Other projects</v-tab>
        <v-tab value="related_terms">Related terms</v-tab>
      </v-tabs>
      <v-tabs-window
        v-if="status == 'success'"
        v-model="tab"
        class="tab-window"
      >
        <v-tabs-window-item
          value="term"
          :transition="false"
          :reverse-transition="false"
        >
          <generic-view :term="universeTerm" />
        </v-tabs-window-item>
        <v-tabs-window-item
          value="other_projects"
          :transition="false"
          :reverse-transition="false"
        >
          <v-lazy>
            <other-projects :universe-term="universeTerm!" />
          </v-lazy>
        </v-tabs-window-item>
        <v-tabs-window-item
          value="related_terms"
          :transition="false"
          :reverse-transition="false"
        >
          <v-lazy>
            <related-terms :current-term="universeTerm" />
          </v-lazy>
        </v-tabs-window-item>
      </v-tabs-window>
    </div>
  </SidePanelSheet>
</template>

<style scoped>
.v-tabs {
  flex-shrink: 0;
}

.term-container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  overflow: auto;
}
pre.term-raw-data {
  overflow: auto;
  background: #fafafa;
  border-radius: 4px;
  box-shadow: inset 0px 0px 5px rgb(0 0 0 / 0.1);
  padding: 10px;
}

.v-lazy {
  height: 100%;
}
</style>
<style>
.v-tabs-window {
  flex: 1;
  overflow: auto;
}

.v-tabs-window .v-window__container {
  width: 100%;
}

.v-tabs-window .v-window-item {
  width: 100%;
  height: 100%;
}
</style>

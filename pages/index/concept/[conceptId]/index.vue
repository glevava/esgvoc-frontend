<script setup lang="ts">
import type { AppConfig } from "~/shared/config";
import { inject } from "vue";
const route = useRoute();
type TabModel = "terms" | "related_vocabulary";

const tab: Ref<TabModel> = ref("terms");

const conceptId = computed(() =>
  decodeURIComponent(route.params.conceptId as string),
);

const selectedProjects = useSelectedProjects();
const viewByModeStore = useViewByModeStore();
const { viewByMode } = storeToRefs(viewByModeStore);
const displayedTermsStore = useDisplayedTermsStore();
const { displayedTerms } = storeToRefs(displayedTermsStore);
const { isFavorite } = useFavoriteTerms();
const vocabulary = useVocabularyStore();
const { termsByConcept, concepts } = storeToRefs(vocabulary);
const conceptDescriptor = computed(
  () => concepts.value.filter((c) => c.id == conceptId.value)[0],
);
const { data: conceptData, status } = await useFetch<{
  terms: string[];
  collections: Record<string, string>;
}>(() => `/api${generateConceptUrl(conceptDescriptor.value)}`, { lazy: true });

const terms = computed(() => termsByConcept.value[conceptId.value] || {});

const sortedTerms = computed(() => {
  return Object.values(terms.value).toSorted((term1, term2) =>
    term1.id.localeCompare(term2.id),
  );
});

const filteredTerms = computed(() =>
  sortedTerms.value.filter(
    (term) =>
      matchesSelectedProjects(
        term.projects,
        selectedProjects.value,
        viewByMode.value,
      ) &&
      isTermMatchingDisplayMode(displayedTerms.value, term, isFavorite, true),
  ),
);

const collections = computed(() => conceptData.value?.collections ?? {});

useHead({
  title: conceptId.value,
});

const { projects: projectsConfig } = inject<AppConfig>("appConfig")!;
</script>

<template>
  <SidePanelSheet>
    <SidePanelHeader />
    <side-panel-title>{{ conceptId }}</side-panel-title>
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec sit amet
      vulputate lacus. Nunc scelerisque imperdiet arcu quis mollis. Nullam neque
      mi, condimentum at molestie ut, dapibus eu dolor. Nullam vitae risus ac
      velit ornare commodo quis at ipsum. Maecenas sed eros posuere, scelerisque
      dui ornare, feugiat nibh. Sed sodales aliquet diam in cursus.
    </p>
    <div class="concept-container">
      <v-tabs v-model="tab" :fixed-tabs="true" :disabled="status == 'pending'">
        <v-tab value="terms">Terms </v-tab>
        <v-tab value="related_vocabulary">Related vocabulary </v-tab>
      </v-tabs>
      <v-tabs-window
        v-if="status == 'success'"
        v-model="tab"
        class="tab-window"
      >
        <v-tabs-window-item
          value="terms"
          :transition="false"
          :reverse-transition="false"
        >
          <term-list :terms="filteredTerms" show-index />
        </v-tabs-window-item>
        <v-tabs-window-item
          value="related_vocabulary"
          :transition="false"
          :reverse-transition="false"
        >
          <v-list>
            <template
              v-for="(collection, projectId, index) in collections"
              :key="projectId"
            >
              <v-divider v-if="index !== 0" thickness="2"></v-divider>
              <v-list-item rounded="xl">
                <v-list-item-title>
                  <v-chip
                    :key="projectId"
                    variant="outlined"
                    :text="projectId.toUpperCase()"
                    :color="projectsConfig[projectId].color"
                  />
                  {{ collection }}
                </v-list-item-title>
              </v-list-item>
            </template>
          </v-list>
        </v-tabs-window-item>
      </v-tabs-window>
    </div>
  </SidePanelSheet>
</template>

<style scoped>
p {
  font-size: 12px;
}

.concept-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.tab-window {
  display: flex;
  flex: 1;
}

.v-window-item {
  height: 100%;
  display: flex;
}

.v-tabs {
  flex-shrink: 0;
}

.v-list {
  width: 100%;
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

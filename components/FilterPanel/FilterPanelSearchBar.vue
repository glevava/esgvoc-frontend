<script lang="ts" setup>
import type { VNodeRef } from "vue";
import type { ConceptDescriptor, TermDescriptor } from "~/shared/types";

const route = useRoute();

// Setup Ctrl-K shortcut to focus search bar
const textField: VNodeRef = useTemplateRef<VNode>("text-field-ref");
const input: ComputedRef<HTMLInputElement> = computed(() =>
  textField.value?.$el.querySelector("input"),
);

const { ctrl_k } = useMagicKeys({
  passive: false,
  onEventFired: (evt) => {
    if (evt.ctrlKey && evt.key === "k" && evt.type === "keydown") {
      evt.preventDefault();
    }
  },
});

whenever(ctrl_k, (v) => {
  if (v) {
    input.value?.focus();
    input.value?.select();
  }
});

// Model

const model = ref("");
const throttledModel = refThrottled(model, 200);

// Search logic

const query = computed(() => ({
  expression: throttledModel.value,
}));

const { data: rawResults, status } = useFetch(() => "/api/search", {
  method: "POST",
  query,
  default: () => [],
});

// Displayed rows

const vocabularyStore = useVocabularyStore();
const { termsByUid, conceptByUid } = storeToRefs(vocabularyStore);

type SearchResult =
  | {
      type: "term";
      value: TermDescriptor;
      uid: string;
    }
  | {
      type: "concept";
      value: ConceptDescriptor;
      uid: string;
    };

const allResults = computed(() =>
  rawResults.value
    .map((result): SearchResult | undefined => {
      switch (result.type) {
        case "concept":
          return {
            type: "concept",
            uid: result.uid,
            value: conceptByUid.value[result.uid],
          };
        case "term": {
          const termDescriptor = termsByUid.value[result.uid];
          if (termDescriptor === undefined) {
            return undefined;
          }
          return {
            type: "term",
            uid: result.uid,
            value: termDescriptor,
          };
        }
      }
    })
    .filter((result): result is SearchResult => result?.value !== undefined),
);

const selectedProjects = useSelectedProjects();
const viewByModeStore = useViewByModeStore();
const { viewByMode } = storeToRefs(viewByModeStore);
const filteredResults = computed(() =>
  allResults.value.filter((result) =>
    matchesSelectedProjects(
      result.value.projects,
      selectedProjects.value,
      viewByMode.value,
    ),
  ),
);

const results = computed(() => filteredResults.value.slice(0, 20));
const showList = computed(
  () => status.value === "pending" || model.value.length > 0,
);

function resultHref(result: SearchResult) {
  switch (result.type) {
    case "term":
      return generateTermUrl(result.value);
    case "concept":
      return generateConceptUrl(result.value);
  }
}

function handleClick(result: SearchResult) {
  navigateTo({
    path: resultHref(result),
    query: route.query,
  });

  // Blur search bar to avoid re-opening results list after navigation
  const focusedElement = document.activeElement;
  if (focusedElement && "blur" in focusedElement) {
    (focusedElement as HTMLInputElement).blur();
  }
}

// Target for the menu search results menu
const textFieldElement = computed(() => textField.value?.$el);
</script>

<template>
  <div>
    <v-text-field
      id="search-bar"
      ref="text-field-ref"
      v-model="model"
      placeholder="Search in ES VOCAB"
      prepend-inner-icon="mdi-magnify"
      single-line
      variant="outlined"
      :hide-details="true"
      :class="{
        'list-shown': showList,
      }"
      rounded="pill"
    >
      <template #append-inner>
        <v-chip
          rounded="xs"
          size="x-small"
          variant="tonal"
          color="#888"
          title="Hit Ctrl-K to focus"
          >Ctrl-K</v-chip
        ></template
      >
    </v-text-field>
    <v-menu
      max-height="512"
      location="bottom"
      :activator="input"
      :target="textFieldElement"
      open-delay="200ms"
      close-delay="2ms"
      open-on-focus
    >
      <v-list v-if="showList">
        <v-list-item v-if="status === 'pending'">Loading...</v-list-item>
        <v-list-item v-else-if="results.length === 0 && model.length > 0"
          >No results found.
        </v-list-item>
        <template v-for="(result, index) of results" :key="result.uid">
          <v-list-item
            link
            :to="{
              path: resultHref(result),
              query: route.query,
            }"
            :value="
              result.uid
              /* Only here to avoid incorrect warnings (see https://github.com/vuetifyjs/vuetify/issues/20516#issuecomment-2593078955)*/
            "
            @click.prevent="() => handleClick(result)"
          >
            <div class="search-result">
              <term-title
                v-if="result.type === 'term'"
                :term="termsByUid[result.uid]"
                show-concept
              />
              <div v-else class="conceptId">
                {{ result.value.id }}
              </div>
              <v-chip
                class="ml-auto"
                size="small"
                color="grey"
                variant="outlined"
                >{{ result.type }}</v-chip
              >
            </div>
          </v-list-item>
          <v-divider v-if="index !== results.length - 1" thickness="2" />
        </template>
      </v-list>
    </v-menu>
  </div>
</template>

<style scoped>
.search-result {
  display: flex;
  flex-direction: row;
}

.search-result .v-chip {
  text-transform: capitalize;
}

.conceptId {
  font-weight: 700;
}
</style>

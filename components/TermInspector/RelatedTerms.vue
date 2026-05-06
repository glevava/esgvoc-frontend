<script setup lang="ts">
import type { TermReference } from "~/shared/types";

const viewByModeStore = useViewByModeStore();
const { viewByMode } = storeToRefs(viewByModeStore);
const selectedProjects = useSelectedProjects();

const vocabularyStore = useVocabularyStore();
const { termsByConcept } = storeToRefs(vocabularyStore);
const props = defineProps<{
  currentTerm: TermReference;
}>();
const { data: allRelatedTermsReferences } = await useFetch<TermReference[]>(
  () => `/api${generateTermUrl(props.currentTerm)}/related`,
  { default: () => [] },
);
const relatedTerms = computed(() => {
  return allRelatedTermsReferences.value
    .map(({ type, id }) => termsByConcept.value[type]?.[id])
    .filter(
      (t) =>
        t !== undefined &&
        !(t.type == props.currentTerm.type && t.id == props.currentTerm.id),
    );
});

function termComparator(term1: TermReference, term2: TermReference) {
  if (term1.type !== term2.type) {
    return term1.type.localeCompare(term2.type);
  }
  return term1.id.localeCompare(term2.id);
}

const visibleRelatedTerms = computed(() =>
  relatedTerms.value
    .filter((t) =>
      matchesSelectedProjects(
        t.projects,
        selectedProjects.value,
        viewByMode.value,
      ),
    )
    .slice(0, 20)
    .toSorted(termComparator),
);
</script>
<template>
  <p v-if="relatedTerms.length === 0" class="text-center">
    No related term found in any project.
  </p>
  <p v-else-if="visibleRelatedTerms.length === 0" class="text-center">
    No related term found matching current project selection.
  </p>
  <term-list v-else :terms="visibleRelatedTerms" show-concept></term-list>
</template>

import type {
  ApiGetVocabularyResponse,
  CollectionsByConceptId,
  ConceptDescriptor,
  TermDescriptor,
} from "~/shared/types";

type TermsByIdMap = Record<string, TermDescriptor>;
type TermsByConceptIdMap = Record<string, TermsByIdMap>;

export const useVocabularyStore = defineStore("vocabulary", () => {
  const concepts: Ref<ConceptDescriptor[]> = ref([]);
  const terms: Ref<TermDescriptor[]> = ref([]);
  const collections: Ref<CollectionsByConceptId> = ref({});

  const termsByConcept: Ref<TermsByConceptIdMap> = computed(() => {
    const newMap: TermsByConceptIdMap = Object.fromEntries(
      concepts.value.map((concept) => [concept.id, {}]),
    );
    terms.value.forEach((term) => {
      newMap[term.type][term.id] = term;
    });
    return newMap;
  });

  async function loadVocabulary() {
    const vocabulary: ApiGetVocabularyResponse =
      await $fetch("/api/vocabulary");
    concepts.value = vocabulary.concepts;
    terms.value = vocabulary.terms;
    collections.value = vocabulary.collections;
  }

  const conceptByUid = computed(() =>
    Object.fromEntries(concepts.value.map((concept) => [concept.id, concept])),
  );

  const termsByUid = computed(() =>
    Object.fromEntries(terms.value.map((term) => [term.uid, term])),
  );

  return {
    concepts,
    terms,
    termsByConcept,
    conceptByUid,
    termsByUid,
    collections,
    loadVocabulary,
  };
});

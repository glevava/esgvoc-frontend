import type {
  ApiGetVocabularyResponse,
  CollectionsByConceptId,
  ConceptDescriptor,
  TermDescriptor,
} from "~/shared/types";
import type { PartialEsgVocTerm } from "../EsgVocClient";
import { esgvocClient } from "../EsgVocClient";
import { useCachedValue } from "../utils/useCachedValue";
import type { EsgVocTerm } from "~/shared/esgvoc";
import { generateTermUid } from "~/utils/generateTermUid";

function getTermDescription(term: EsgVocTerm): string {
  const partial = term as PartialEsgVocTerm;
  return (
    partial.long_name ??
    partial.description ??
    partial.name ??
    partial.regex ??
    partial.label_extended ??
    partial.license ??
    (partial.type === "table" ? partial.id : "") ??
    partial.id
  );
}

function buildTermDescriptor(
  esgvocTerm: EsgVocTerm,
  suggestedTermsUids: Set<string>,
): TermDescriptor {
  const uid = generateTermUid(esgvocTerm);
  return {
    uid,
    id: esgvocTerm.id,
    description: getTermDescription(esgvocTerm),
    type: esgvocTerm.type,
    projects: [],
    suggested: suggestedTermsUids.has(uid),
  };
}

export async function getTermDescriptors(): Promise<TermDescriptor[]> {
  const universe = await esgvocClient.getAllTerms();
  const projects = await esgvocClient.getProjects();
  const suggestedTermsReferences = await esgvocClient.getSuggestedTerms();
  const suggestedTermsUids = new Set(
    suggestedTermsReferences.map(generateTermUid),
  );

  const terms = universe.map((universeTerm) =>
    buildTermDescriptor(universeTerm, suggestedTermsUids),
  );

  const termsByUid = Object.fromEntries(
    terms.map((t) => [generateTermUid(t), t]),
  );

  for (const projectId of projects) {
    const projectTerms = await esgvocClient.getAllTerms(projectId);
    const projectTermUids = projectTerms.map((projectTerm) =>
      generateTermUid(projectTerm),
    );

    for (const uid of projectTermUids) {
      if (termsByUid[uid] !== undefined) {
        termsByUid[uid].projects.push(projectId);
      }
    }
  }
  return terms;
}

async function buildVocabulary(): Promise<ApiGetVocabularyResponse> {
  const terms = await getTermDescriptors();
  const conceptsIds = new Set(terms.map((term) => term.type));
  const concepts: ConceptDescriptor[] = [];
  const collections: CollectionsByConceptId = {};
  for (const conceptId of conceptsIds) {
    const projectCollections =
      await esgvocClient.getCollectionFromDataDescriptorInAllProjects(
        conceptId,
      );
    collections[conceptId] = Object.fromEntries(
      projectCollections.map(([project, collection]) => [
        project,
        collection,
      ]) || [],
    );
    concepts.push({
      id: conceptId,
      description: "Concept" as const,
      projects: projectCollections.map(([project, _]) => project),
    });
  }

  concepts.sort((c1, c2) => c1.id.localeCompare(c2.id));
  return { terms, concepts, collections };
}

const CACHE_DURATION = 60 * 60 * 1_000; // 1 hour

/**
 * Handle request, returns the cached graph or compute it when the cache is expired
 */
export default defineEventHandler(
  async (event): Promise<ApiGetVocabularyResponse> => {
    const { value: graph, timestamp } = await useCachedValue(
      "vocabulary",
      buildVocabulary,
      { cacheDuration: CACHE_DURATION },
    );

    const lastModified = new Date(timestamp).toUTCString();
    setResponseHeader(event, "last-modfied", lastModified);
    return graph;
  },
);

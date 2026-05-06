import type { ConceptReference } from "~/shared/types";

export function generateConceptUrl(concept: ConceptReference): string {
  return `/concept/${encodeURIComponent(concept.id)}`;
}

import type { TermReference } from "~/shared/types";

/**
 * Several terms from different concepts can share the same uid.
 * This functions generates globally unique ids for terms.
 */
export function generateTermUid(termReference: TermReference) {
  return `${termReference.type}.${termReference.id}`;
}

import type { TermReference } from "~/shared/types";

export function generateTermUrl(term: TermReference): string {
  return `/concept/${encodeURIComponent(term.type)}/term/${encodeURIComponent(term.id)}`;
}

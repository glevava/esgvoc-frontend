import type { TermDescriptor } from "~/shared/types";

export function isTermMatchingDisplayMode(
  displayedTerms: DisplayedTerms,
  term: TermDescriptor,
  isFavorite: (termUid: string) => boolean,
  showUntagged?: boolean,
) {
  if (displayedTerms === "All") {
    return showUntagged ?? (isFavorite(term.uid) || term.suggested);
  }
  if (displayedTerms === "Favorites") {
    return isFavorite(term.uid);
  }
  if (displayedTerms === "Suggested") {
    return term.suggested;
  }
}

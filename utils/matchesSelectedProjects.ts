export function matchesSelectedProjects(
  projects: string[],
  selectedProjects: string[],
  viewByMode: ViewByMode,
) {
  if (selectedProjects.length === 0) {
    return true;
  }
  switch (viewByMode) {
    case "union":
      return selectedProjects.some((p) => projects.includes(p));
    case "intersection":
      return selectedProjects.every((p) => projects.includes(p));
  }
}

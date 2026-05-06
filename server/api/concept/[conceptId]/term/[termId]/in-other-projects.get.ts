import { esgvocClient } from "~/server/EsgVocClient";

export default defineEventHandler(async (event) => {
  const conceptId = decodeURIComponent(event.context.params!.conceptId);
  const termId = decodeURIComponent(event.context.params!.termId);
  const termInOtherProjects =
    await esgvocClient.getTermFromUniverseTermIdInAllProjects(
      conceptId,
      termId,
    );
  return (
    termInOtherProjects?.map(([projectId, _collection, term]) => ({
      projectId,
      term,
    })) ?? []
  );
});

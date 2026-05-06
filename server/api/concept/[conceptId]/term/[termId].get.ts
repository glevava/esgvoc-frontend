import { esgvocClient } from "~/server/EsgVocClient";

export default defineEventHandler(async (event) => {
  const conceptId = decodeURIComponent(event.context.params!.conceptId);
  const termId = decodeURIComponent(event.context.params!.termId);
  return await esgvocClient.getTermData(conceptId, termId);
});

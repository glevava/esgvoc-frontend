import { esgvocClient } from "~/server/EsgVocClient";

export default defineEventHandler(async (event) => {
  const termId = decodeURIComponent(event.context.params!.termId);
  return await esgvocClient.getRelatedTerms(termId);
});

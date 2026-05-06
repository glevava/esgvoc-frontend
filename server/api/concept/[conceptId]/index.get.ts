import { esgvocClient } from "~/server/EsgVocClient";

export default defineEventHandler(async (event) => {
  const conceptId = decodeURIComponent(event.context.params!.conceptId);
  const terms = await esgvocClient.getDataDescriptorTerms(conceptId);
  const collections =
    await esgvocClient.getCollectionFromDataDescriptorInAllProjects(conceptId);
  return {
    terms: terms?.map(({ id }) => id) ?? [],
    collections: Object.fromEntries(
      collections?.map(([project, collection, _]) => [project, collection]) ??
        [],
    ),
  };
});

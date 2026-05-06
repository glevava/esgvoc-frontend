import { esgvocClient } from "../EsgVocClient";

export default defineEventHandler(async (): Promise<string[]> => {
  return await esgvocClient.getProjects();
});

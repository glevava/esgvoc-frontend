import type { ApiSearchResult } from "~/shared/types";
import { esgvocClient } from "../EsgVocClient";
import { generateTermUid } from "~/utils/generateTermUid";

export default defineEventHandler(async (event): Promise<ApiSearchResult[]> => {
  const query = getQuery(event);
  let expression: string;
  if (Array.isArray(query.expression)) {
    expression = query.expression[0];
  } else if (typeof query.expression === "string") {
    expression = query.expression;
  } else {
    throw createError({
      statusCode: 400,
      statusMessage: "Missing query parameter `expression`",
    });
  }
  if (expression === "") {
    return [];
  }
  return (await esgvocClient.searchItems(expression)).map((result) => {
    switch (result.type) {
      case "concept":
        return {
          ...result,
          uid: result.value.id,
        };
      case "term":
        return {
          ...result,
          uid: generateTermUid(result.value),
        };
    }
  });
});

import type { EsgVocTerm, EsgVocTermBase } from "~/shared/esgvoc";
import type { TermReference } from "~/shared/types";

const { apiUrl } = useRuntimeConfig();

/**
 * Utility type that converts an Union into an Intersection.
 *
 * See usage below.
 *
 * @example
 * type RoaringMonkey = UnionToIntersection<{roaring: true} | {type: "monkey"}>
 */
type UnionToIntersection<U> = (
  U extends unknown ? (k: U) => void : never
) extends (k: infer I) => void
  ? I
  : never;

/**
 * Type containing all propertiers of all terms.
 * All properties but shared ones (type and id) are marked as potentially undefined.
 *
 * This is equivalent to writing Partial<VariableTerm> & Partial<ExperimentTerm> &
 * ... & EsgVocTermBase
 *
 * @example
 * const partial = term as PartialEsgvocTerm;
 * const description = partial.description ?? partial.id
 */
export type PartialEsgVocTerm = Omit<
  UnionToIntersection<Partial<EsgVocTerm>>,
  "type"
> &
  EsgVocTermBase<EsgVocTerm["type"]>;

// --------- FETCH HELPERS ---------

async function _getResponse<T>(
  url: string,
  params: Record<string, string | string[]> = {},
): Promise<T | null> {
  try {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (typeof value === "string") {
        searchParams.append(key, value);
      } else if (Array.isArray(value)) {
        for (const v of value) {
          searchParams.append(key, v);
        }
      }
    });
    const finalUrl = `${url}?${searchParams.toString()}`;
    const response = await fetch(finalUrl);
    return (await response.json()) as T;
  } catch (error) {
    console.error(`Error fetching ${url}:`, error);
    return null;
  }
}

export class EsgVocClient {
  // --------- API CALLS ---------
  async getProjects(): Promise<string[]> {
    const url = `${apiUrl}/projects`;
    const data = await _getResponse<string[]>(url);
    return data ?? [];
  }

  async getAllTerms(projectId?: string): Promise<EsgVocTerm[]> {
    const url = projectId
      ? `${apiUrl}/projects/${projectId}/terms/`
      : `${apiUrl}/universe/terms/`;

    const params = {
      selected_term_fields: [
        "id",
        "type",
        "name",
        "long_name",
        "description",
        "regex",
        "label_extended",
        "license",
      ],
    };

    const data = await _getResponse<EsgVocTerm[]>(url, params);

    const formattedData = data ?? [];
    return formattedData;
  }

  async getTermData(
    conceptId: string,
    termId: string,
  ): Promise<EsgVocTerm | null> {
    const url = `${apiUrl}/universe/data_descriptors/${encodeURIComponent(conceptId)}/terms/${encodeURIComponent(termId)}`;
    return await _getResponse<EsgVocTerm>(url);
  }

  async getDataDescriptorTerms(
    conceptId: string,
  ): Promise<EsgVocTerm[] | null> {
    const url = `${apiUrl}/universe/data_descriptors/${encodeURIComponent(conceptId)}/terms/`;
    return await _getResponse<EsgVocTerm[]>(url);
  }

  async getCollectionFromDataDescriptorInAllProjects(
    conceptId: string,
  ): Promise<[string, string, EsgVocTerm][]> {
    const url = `${apiUrl}/cross/collections`;
    return (
      (await _getResponse<[string, string, EsgVocTerm][]>(url, {
        data_descriptor_id: conceptId,
      })) || []
    );
  }

  async getTermFromUniverseTermIdInAllProjects(
    conceptId: string,
    termId: string,
  ): Promise<[string, string, EsgVocTerm][] | null> {
    const url = `${apiUrl}/cross/terms`;
    return await _getResponse<[string, string, EsgVocTerm][]>(url, {
      data_descriptor_id: conceptId,
      universe_term_id: termId,
    });
  }

  async getRelatedTerms(termId: string): Promise<TermReference[] | null> {
    const url = `${apiUrl}/search/terms/universe`;
    const terms: EsgVocTerm[] | null = await _getResponse(url, {
      expression: `"${termId}"`,
      only_id: "true",
      limit: "100",
      selected_term_fields: ["type"],
    });
    return terms!.map((term: EsgVocTerm) => ({
      type: term.type,
      id: term.id,
    }));
  }

  async getSuggestedTerms(): Promise<TermReference[]> {
    const terms: EsgVocTerm[] | null = await _getResponse(
      `${apiUrl}/universe/suggested/terms`,
    );
    return terms!.map((term: EsgVocTerm) => ({
      type: term.type,
      id: term.id,
    }));
  }

  async searchItems(expression: string) {
    const url = `${apiUrl}/search/items/universe`;
    const results =
      (await _getResponse<
        {
          id: string;
          kind: "term" | "data_descriptor";
          parent_id: string;
        }[]
      >(url, {
        expression: `"${expression}"`,
      })) ?? [];
    return results!.map(({ id, kind, parent_id }) => {
      switch (kind) {
        case "data_descriptor":
          return {
            type: "concept" as const,
            value: {
              id,
            },
          };
        case "term":
          return {
            type: "term" as const,
            value: {
              type: parent_id,
              id,
            },
          };
      }
    });
  }
}

export const esgvocClient = new EsgVocClient();

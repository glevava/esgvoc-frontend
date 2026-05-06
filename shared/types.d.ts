export interface ConceptReference {
  id: string;
}

export interface ConceptDescriptor {
  id: string;
  description: "Concept";
  projects: string[];
}

export interface TermReference {
  id: string;
  type: string;
}

export interface TermDescriptor {
  uid: string;
  id: string;
  type: string;
  description: string;
  projects: string[];
  suggested: boolean;
}

export interface ConceptCollection {
  [projectId: string]: string;
}

export interface CollectionsByConceptId {
  [conceptId: string]: ConceptCollection;
}

export interface ApiGetVocabularyResponse {
  terms: TermDescriptor[];
  concepts: ConceptDescriptor[];
  collections: CollectionsByConceptId;
}

export interface GraphInstance {
  centerOnNode(): void;
}

// /api/search response
type ApiSearchResult =
  | {
      type: "term";
      value: TermReference;
      uid: string;
    }
  | {
      type: "concept";
      value: ConceptReference;
      uid: string;
    };

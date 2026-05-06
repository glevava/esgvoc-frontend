export type EsgVocTermBase<T extends string> = {
  id: string;
  type: T;
};

export interface ConsortiumTerm extends EsgVocTermBase<"consortium"> {
  drs_name: string;
  validation_method: string;
  name: string | null;
  status: string;
  changes: string;
  url: string;
  description: string;
  "cmip-acronym": string;
}

export interface TemporalLabelTerm extends EsgVocTermBase<"temporal_label"> {
  drs_name: string;
  description: string;
  label: string;
}

export interface AreaLabelTerm extends EsgVocTermBase<"area_label"> {
  drs_name: string;
  description: string;
  label: string;
}

export interface ProductTerm extends EsgVocTermBase<"product"> {
  drs_name: string;
  description: string;
  kind: string;
}
export interface OrganisationTerm extends EsgVocTermBase<"institution"> {
  drs_name: string;
  acronyms: string[];
  aliases: string[];
  established: number;
  labels: string[];
  location: {
    city: string;
    country: string[];
    lat: number;
    lon: number;
  };
  name: string;
  ror: string;
  url: string[];
  "cmip-acronym": string;
}
export interface PhysicIndexTerm extends EsgVocTermBase<"physic_index"> {
  regex: string;
}
export interface TimeRangeTerm extends EsgVocTermBase<"time_range"> {
  separator: string;
  parts: Array<{
    id: string;
    type: string;
    is_required: boolean;
  }>;
  description: string;
}

export interface VerticalLabelTerm extends EsgVocTermBase<"vertical_label"> {
  regex: string;
  description: string;
}
export interface ModelComponentTerm extends EsgVocTermBase<"model_component"> {
  drs_name: string;
  description: string;
  name: string;
  realm: {
    id: string;
  };
  nominal_resolution: {
    id: string;
  };
  version: number;
}

export interface ResolutionTerm extends EsgVocTermBase<"resolution"> {
  drs_name: string;
  description: string;
  value: string;
  name: string;
  unit: string;
}

export interface SourceTerm extends EsgVocTermBase<"source"> {
  drs_name: string;
  activity_participation: string[];
  cohort: string[];
  organisation_id: string[];
  label: string;
  label_extended: string;
  license: {
    id: string;
    "exceptions-contact": string | null;
    "source-specific-info": string;
  };
  model_component: Record<string, string>;
  release_year: number;
}
export interface InitialisationIndexTerm
  extends EsgVocTermBase<"initialisation_index"> {
  regex: string;
}

export interface RealisationIndexTerm
  extends EsgVocTermBase<"realisation_index"> {
  regex: string;
}
export interface ActivityTerm extends EsgVocTermBase<"activity"> {
  drs_name: string;
  name: string;
  long_name: string;
  url: string | null;
  cmip_acronym: string;
}

export interface TableTerm extends EsgVocTermBase<"table"> {
  drs_name: string;
  product: string;
  table_date: string;
  variable_entry: string[];
}
export interface FrequencyTerm extends EsgVocTermBase<"frequency"> {
  drs_name: string;
  description: string;
  long_name: string;
  name: string;
  unit: string;
}

export interface SubExperimentTerm extends EsgVocTermBase<"sub_experiment"> {
  drs_name: string;
  description: string;
}

export interface DateTerm extends EsgVocTermBase<"date"> {
  regex: string;
}

export interface RealmTerm extends EsgVocTermBase<"realm"> {
  drs_name: string;
  description: string;
  name: string;
}

export interface HorizontalLabelTerm
  extends EsgVocTermBase<"horizontal_label"> {
  drs_name: string;
  description: string;
  label: string;
}
export interface MipEraTerm extends EsgVocTermBase<"mip_era"> {
  drs_name: string;
  start: number;
  end: number;
  name: string;
  url: string;
}
export interface ExperimentTerm extends EsgVocTermBase<"experiment"> {
  drs_name: string;
  activity: string[];
  description?: string;
  tier: number;
  experiment_id: string;
  sub_experiment_id: string[];
  experiment: string;
  required_model_components: string[];
  additional_allowed_model_components: string[];
  start_year: number | null;
  end_year: number | null;
  min_number_yrs_per_sim: number;
  parent_activity_id: string[];
  parent_experiment_id: string[];
  activity_id: string[];
}

export interface ForcingIndexTerm extends EsgVocTermBase<"forcing_index"> {
  regex: string;
}
export interface VariantLabelTerm extends EsgVocTermBase<"variant_label"> {
  separator: string;
  parts: {
    id: string;
    type: string;
    is_required: boolean;
  }[];
  description: string;
}
export interface LicenseTerm extends EsgVocTermBase<"license"> {
  drs_name: string;
  kind: string;
  license: string;
  url: string;
}
export interface DirectoryDateTerm extends EsgVocTermBase<"directory_date"> {
  regex: string;
}

export interface SourceTypeTerm extends EsgVocTermBase<"source_type"> {
  drs_name: string;
  description: string;
}

export interface GridTerm extends EsgVocTermBase<"grid"> {
  drs_name: string;
  description: string;
  short_name: string;
  name: string;
  region: string;
}

export type InstitutionTerm = OrganisationTerm; // FIXME check why we have two data descriptors/api endpoints for a single concept
export interface VariableTerm extends EsgVocTermBase<"variable"> {
  drs_name: string;
  validation_method: string;
  long_name: string;
  standard_name: string;
  units: string;
  cmip_acronym: string;
}

export type EsgVocTerm =
  | ConsortiumTerm
  | TemporalLabelTerm
  | AreaLabelTerm
  | ProductTerm
  | OrganisationTerm
  | PhysicIndexTerm
  | TimeRangeTerm
  | VerticalLabelTerm
  | ModelComponentTerm
  | ResolutionTerm
  | SourceTerm
  | InitialisationIndexTerm
  | RealisationIndexTerm
  | ActivityTerm
  | TableTerm
  | FrequencyTerm
  | SubExperimentTerm
  | DateTerm
  | RealmTerm
  | HorizontalLabelTerm
  | MipEraTerm
  | ExperimentTerm
  | ForcingIndexTerm
  | VariantLabelTerm
  | LicenseTerm
  | DirectoryDateTerm
  | SourceTypeTerm
  | GridTerm
  | InstitutionTerm
  | VariableTerm;

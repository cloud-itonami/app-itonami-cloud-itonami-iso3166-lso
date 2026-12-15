export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-lso" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.lesothomarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Lso" as const;
export const ONTOLOGY_DISPLAY_NAME = "Lesotho Public-Sector Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Lesotho (LSO) public-sector supplier registration, contractor categorisation, and procurement-plan compliance tracking under the Public Procurement Regulations 2007 and Companies" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/lesotho-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SupplierRegistration": "entityId",
  "ContractorCategory": "entityId",
  "ProcurementPlan": "entityId",
  "CompanyRegistration": "entityId",
  "CompliancePhase": "entityId",
  "StatuteCitation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-supplier-entity": {
    "objectType": "SupplierRegistration",
    "primaryKey": "entityId"
  },
  "assign-contractor-category": {
    "objectType": "ContractorCategory",
    "primaryKey": "entityId"
  },
  "publish-procurement-plan": {
    "objectType": "ProcurementPlan",
    "primaryKey": "entityId"
  },
  "advance-compliance-phase": {
    "objectType": "CompliancePhase",
    "primaryKey": "entityId"
  },
  "validate-statute-currency": {
    "objectType": "StatuteCitation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

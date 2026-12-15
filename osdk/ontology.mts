import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-lso under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSupplierRegistration = defineObject({
  apiName: "SupplierRegistration",
  displayName: "Supplier Registration Record",
  pluralDisplayName: "Supplier Registration Records",
  description: "A registered supplier entity in the Lesotho public-procurement database as maintained by the Ministry of Finance and Development Planning under the Public Procurement Regulations 2",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registrationNumber: str(),
    legalName: str(),
    taxpayerIdentificationNumber: str(),
    registrationDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContractorCategory = defineObject({
  apiName: "ContractorCategory",
  displayName: "Contractor Category",
  pluralDisplayName: "Contractor Categorys",
  description: "A contractor registration category (A/B/C/D) defined by the gov.ls Contractors Registration Certificate fee schedule, serving as a gate for engagements seeking contractor registrat",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    categoryCode: str(),
    registrationFee: int(),
    minimumCapacity: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementPlan = defineObject({
  apiName: "ProcurementPlan",
  displayName: "Procurement Plan",
  pluralDisplayName: "Procurement Plans",
  description: "A published procurement plan by a government entity under the Public Procurement Regulations 2007, detailing planned acquisitions and supplier eligibility requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planReference: str(),
    publishingEntity: str(),
    publicationDate: ts(),
    estimatedValue: dbl(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompanyRegistration = defineObject({
  apiName: "CompanyRegistration",
  displayName: "Company Registration",
  pluralDisplayName: "Company Registrations",
  description: "A business or company registration record filed with the Companies Register (Ministry of Trade & Industry) or via the One-Stop Business Facilitation Centre (OBFC).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    companyNumber: str(),
    registeredName: str(),
    incorporationDate: ts(),
    registrationChannel: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompliancePhase = defineObject({
  apiName: "CompliancePhase",
  displayName: "Compliance Phase",
  pluralDisplayName: "Compliance Phases",
  description: "A discrete phase in the market-entry compliance workflow for a supplier or contractor, tracked through the governor contract lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    startedAt: ts(),
    completedAt: ts(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteCitation = defineObject({
  apiName: "StatuteCitation",
  displayName: "Statute Citation",
  pluralDisplayName: "Statute Citations",
  description: "A reference to a governing statute, regulation, or legal instrument cited in the compliance framework, sourced from LesLII or official government publications.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    citationTitle: str(),
    issuingAuthority: str(),
    sourceUrl: str(),
    effectiveDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSupplierRegistrationHasContractorCategory = defineLink({
  apiName: "supplierRegistrationHasContractorCategory",
  one: {
    object: objSupplierRegistration,
    metadata: {
      apiName: "contractorCategories",
      displayName: "contractorCategories",
      pluralDisplayName: "contractorCategories",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContractorCategory,
    metadata: {
      apiName: "supplierRegistrations",
      displayName: "supplierRegistrations",
      pluralDisplayName: "supplierRegistrations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcurementPlanReferencesSupplierRegistration = defineLink({
  apiName: "procurementPlanReferencesSupplierRegistration",
  one: {
    object: objProcurementPlan,
    metadata: {
      apiName: "referencedSupplierRegistrations",
      displayName: "referencedSupplierRegistrations",
      pluralDisplayName: "referencedSupplierRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplierRegistration,
    metadata: {
      apiName: "procurementPlans",
      displayName: "procurementPlans",
      pluralDisplayName: "procurementPlans",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCompanyRegistrationSupportsSupplierRegistration = defineLink({
  apiName: "companyRegistrationSupportsSupplierRegistration",
  one: {
    object: objCompanyRegistration,
    metadata: {
      apiName: "supportedSupplierRegistrations",
      displayName: "supportedSupplierRegistrations",
      pluralDisplayName: "supportedSupplierRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplierRegistration,
    metadata: {
      apiName: "companyRegistrations",
      displayName: "companyRegistrations",
      pluralDisplayName: "companyRegistrations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplierRegistrationHasCompliancePhases = defineLink({
  apiName: "supplierRegistrationHasCompliancePhases",
  one: {
    object: objSupplierRegistration,
    metadata: {
      apiName: "compliancePhases",
      displayName: "compliancePhases",
      pluralDisplayName: "compliancePhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "supplierRegistrations",
      displayName: "supplierRegistrations",
      pluralDisplayName: "supplierRegistrations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStatuteCitationGovernsProcurementPlan = defineLink({
  apiName: "statuteCitationGovernsProcurementPlan",
  one: {
    object: objStatuteCitation,
    metadata: {
      apiName: "governingStatuteCitations",
      displayName: "governingStatuteCitations",
      pluralDisplayName: "governingStatuteCitations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementPlan,
    metadata: {
      apiName: "procurementPlans",
      displayName: "procurementPlans",
      pluralDisplayName: "procurementPlans",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterSupplierEntity = defineCreateObjectAction({
  objectType: objSupplierRegistration,
  apiName: "register-supplier-entity",
  displayName: "Register Supplier Entity",
  description: "Creates a new supplier registration record in the procurement database, validating TIN and company registration prerequisites.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registrationNumber: reqStr(),
    legalName: reqStr(),
    taxpayerIdentificationNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignContractorCategory = defineCreateObjectAction({
  objectType: objContractorCategory,
  apiName: "assign-contractor-category",
  displayName: "Assign Contractor Category",
  description: "Assigns or updates a contractor category (A/B/C/D) to a supplier registration, applying the gov.ls fee schedule gate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    categoryCode: reqStr(),
    registrationFee: reqInt(),
    minimumCapacity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishProcurementPlan = defineCreateObjectAction({
  objectType: objProcurementPlan,
  apiName: "publish-procurement-plan",
  displayName: "Publish Procurement Plan",
  description: "Marks a procurement plan as published and triggers downstream supplier eligibility notifications.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planReference: reqStr(),
    publishingEntity: reqStr(),
    publicationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCompliancePhase = defineCreateObjectAction({
  objectType: objCompliancePhase,
  apiName: "advance-compliance-phase",
  displayName: "Advance Compliance Phase",
  description: "Transitions a compliance phase from in-progress to completed, enforcing phase ordering and governor contract checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateStatuteCurrency = defineCreateObjectAction({
  objectType: objStatuteCitation,
  apiName: "validate-statute-currency",
  displayName: "Validate Statute Currency",
  description: "Checks whether a cited statute or regulation remains in force and flags any that have been amended or repealed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    citationTitle: reqStr(),
    issuingAuthority: reqStr(),
    sourceUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

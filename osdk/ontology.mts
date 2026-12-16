import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRobotModel = defineObject({
  apiName: "RobotModel",
  displayName: "Robot Model",
  pluralDisplayName: "Robot Models",
  description: "A home-care robot product listed on the Giemon Kaigo landing page.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelName: str(),
    releaseDate: ts(),
    monthlyPrice: dbl(),
    isAvailable: bool(),
    careLevelSupport: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCareLevelEntitlement = defineObject({
  apiName: "CareLevelEntitlement",
  displayName: "Care Level Entitlement",
  pluralDisplayName: "Care Level Entitlements",
  description: "A row in the care-level entitlement table showing benefit limits per 要介護度.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    careLevel: str(),
    monthlyLimit: dbl(),
    copayRatio: dbl(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInsuranceBenefitEstimate = defineObject({
  apiName: "InsuranceBenefitEstimate",
  displayName: "Insurance Benefit Estimate",
  pluralDisplayName: "Insurance Benefit Estimates",
  description: "A user-facing estimate of 住宅改修費給付 (home renovation benefit) computed from care level and renovation cost.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    renovationCost: dbl(),
    estimatedBenefit: dbl(),
    careLevelUsed: str(),
    isDiscrepancyFlagged: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPricingPlan = defineObject({
  apiName: "PricingPlan",
  displayName: "Pricing Plan",
  pluralDisplayName: "Pricing Plans",
  description: "A pricing plan offered alongside robot rental on the landing page.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planName: str(),
    basePrice: dbl(),
    contractMonths: int(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLandingPageSection = defineObject({
  apiName: "LandingPageSection",
  displayName: "Landing Page Section",
  pluralDisplayName: "Landing Page Sections",
  description: "A section of the Giemon Kaigo single-page landing site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sectionKey: str(),
    order: int(),
    isVisible: bool(),
    contentDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInquiryRequest = defineObject({
  apiName: "InquiryRequest",
  displayName: "Inquiry Request",
  pluralDisplayName: "Inquiry Requests",
  description: "A customer inquiry submitted through the landing page contact form.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    submitterName: str(),
    submitterEmail: str(),
    messageBody: str(),
    submittedAt: ts(),
    isResolved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRobotPricingPlan = defineLink({
  apiName: "robotPricingPlan",
  one: {
    object: objRobotModel,
    metadata: {
      apiName: "pricingPlans",
      displayName: "pricingPlans",
      pluralDisplayName: "pricingPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPricingPlan,
    metadata: {
      apiName: "robotModels",
      displayName: "robotModels",
      pluralDisplayName: "robotModels",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBenefitEstimateCareLevel = defineLink({
  apiName: "benefitEstimateCareLevel",
  one: {
    object: objInsuranceBenefitEstimate,
    metadata: {
      apiName: "careLevelEntitlements",
      displayName: "careLevelEntitlements",
      pluralDisplayName: "careLevelEntitlements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareLevelEntitlement,
    metadata: {
      apiName: "benefitEstimates",
      displayName: "benefitEstimates",
      pluralDisplayName: "benefitEstimates",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInquiryRobotModel = defineLink({
  apiName: "inquiryRobotModel",
  one: {
    object: objInquiryRequest,
    metadata: {
      apiName: "robotModels",
      displayName: "robotModels",
      pluralDisplayName: "robotModels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotModel,
    metadata: {
      apiName: "inquiryRequests",
      displayName: "inquiryRequests",
      pluralDisplayName: "inquiryRequests",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSectionRobotModel = defineLink({
  apiName: "sectionRobotModel",
  one: {
    object: objLandingPageSection,
    metadata: {
      apiName: "robotModels",
      displayName: "robotModels",
      pluralDisplayName: "robotModels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotModel,
    metadata: {
      apiName: "landingPageSections",
      displayName: "landingPageSections",
      pluralDisplayName: "landingPageSections",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSectionPricingPlan = defineLink({
  apiName: "sectionPricingPlan",
  one: {
    object: objLandingPageSection,
    metadata: {
      apiName: "pricingPlans",
      displayName: "pricingPlans",
      pluralDisplayName: "pricingPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPricingPlan,
    metadata: {
      apiName: "landingPageSections",
      displayName: "landingPageSections",
      pluralDisplayName: "landingPageSections",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kaigoRobotBenefitToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kaigoRobotBenefitGovernedRecords",
      displayName: "kaigoRobotBenefitGovernedRecords",
      pluralDisplayName: "kaigoRobotBenefitGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotModel,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kaigoRobotBenefitToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kaigoRobotBenefitDomainItems",
      displayName: "kaigoRobotBenefitDomainItems",
      pluralDisplayName: "kaigoRobotBenefitDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotModel,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPublishRobotModel = defineCreateObjectAction({
  objectType: objRobotModel,
  apiName: "publish-robot-model",
  displayName: "Publish Robot Model",
  description: "Sets isAvailable to true and records the release timestamp, making the robot model visible on the landing page.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelName: reqStr(),
    releaseDate: reqTs(),
    monthlyPrice: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecalculateBenefitEstimate = defineCreateObjectAction({
  objectType: objInsuranceBenefitEstimate,
  apiName: "recalculate-benefit-estimate",
  displayName: "Recalculate Benefit Estimate",
  description: "Re-runs the benefit calculation using the linked CareLevelEntitlement and updates estimatedBenefit and isDiscrepancyFlagged.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    renovationCost: reqDbl(),
    estimatedBenefit: reqDbl(),
    careLevelUsed: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitInquiry = defineCreateObjectAction({
  objectType: objInquiryRequest,
  apiName: "submit-inquiry",
  displayName: "Submit Inquiry",
  description: "Creates a new InquiryRequest record from the landing page contact form with submittedAt set to the current time.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    submitterName: reqStr(),
    submitterEmail: reqStr(),
    messageBody: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionToggleSectionVisibility = defineCreateObjectAction({
  objectType: objLandingPageSection,
  apiName: "toggle-section-visibility",
  displayName: "Toggle Section Visibility",
  description: "Flips the isVisible boolean on the target LandingPageSection to control whether it renders on the SPA.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sectionKey: reqStr(),
    order: reqInt(),
    isVisible: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagEntitlementDiscrepancy = defineCreateObjectAction({
  objectType: objCareLevelEntitlement,
  apiName: "flag-entitlement-discrepancy",
  displayName: "Flag Entitlement Discrepancy",
  description: "Marks a CareLevelEntitlement row as suspect by recording a discrepancy note, used when the 2-tier offset in the entitlement table is detected.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    careLevel: reqStr(),
    monthlyLimit: reqDbl(),
    copayRatio: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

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
  description: "Common governed interface for cloud-itonami/app-itonami-kaigo under ADR-2608130100 and ADR-0093.",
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

export const objRobotModel = defineObject({
  apiName: "RobotModel",
  displayName: "Robot Model",
  pluralDisplayName: "Robot Models",
  description: "A home-care robot product listed on the Giemon Kaigo landing page, including specs and care scenarios.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelCode: str(),
    productName: str(),
    careScenario: str(),
    releaseDate: ts(),
    isAvailable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCareInsuranceBenefit = defineObject({
  apiName: "CareInsuranceBenefit",
  displayName: "Care Insurance Benefit",
  pluralDisplayName: "Care Insurance Benefits",
  description: "A calculated estimate of the home-renovation cost subsidy (住宅改修費給付) available under long-term care insurance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    careLevel: str(),
    estimatedSubsidyAmount: dbl(),
    selfPayRatio: dbl(),
    municipalityCode: str(),
    isEstimateOnly: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCareLevelEntitlement = defineObject({
  apiName: "CareLevelEntitlement",
  displayName: "Care Level Entitlement",
  pluralDisplayName: "Care Level Entitlements",
  description: "Entitlement limit table entry for a given care level, mapping to the maximum monthly benefit amount under long-term care insurance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    careLevelCode: str(),
    monthlyLimitAmount: dbl(),
    effectiveFrom: ts(),
    hasKnownDiscrepancy: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPricingPlan = defineObject({
  apiName: "PricingPlan",
  displayName: "Pricing Plan",
  pluralDisplayName: "Pricing Plans",
  description: "A pricing plan offered for robot rental or purchase, displayed on the landing page.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planName: str(),
    monthlyFeeAmount: dbl(),
    contractTermMonths: int(),
    includesMaintenance: bool(),
    isFeatured: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInquiryRequest = defineObject({
  apiName: "InquiryRequest",
  displayName: "Inquiry Request",
  pluralDisplayName: "Inquiry Requests",
  description: "An inbound inquiry or contact request submitted through the landing page inquiry form.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inquiryType: str(),
    submittedAt: ts(),
    isResponded: bool(),
    responseDeadline: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLandingPageSection = defineObject({
  apiName: "LandingPageSection",
  displayName: "Landing Page Section",
  pluralDisplayName: "Landing Page Sections",
  description: "A section of the Giemon Kaigo single-page application, tracking content blocks and their rendering state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sectionKey: str(),
    displayOrder: int(),
    isVisible: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkModelPricingPlan = defineLink({
  apiName: "modelPricingPlan",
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

export const linkBenefitCareLevel = defineLink({
  apiName: "benefitCareLevel",
  one: {
    object: objCareInsuranceBenefit,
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
      apiName: "benefitRecords",
      displayName: "benefitRecords",
      pluralDisplayName: "benefitRecords",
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
      apiName: "pageSections",
      displayName: "pageSections",
      pluralDisplayName: "pageSections",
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
      apiName: "pageSections",
      displayName: "pageSections",
      pluralDisplayName: "pageSections",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishRobotModel = defineCreateObjectAction({
  objectType: objRobotModel,
  apiName: "publish-robot-model",
  displayName: "Publish Robot Model",
  description: "Publishes a robot model to the landing page, making it visible in the product introduction section.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelCode: reqStr(),
    productName: reqStr(),
    careScenario: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecalculateBenefitEstimate = defineCreateObjectAction({
  objectType: objCareInsuranceBenefit,
  apiName: "recalculate-benefit-estimate",
  displayName: "Recalculate Benefit Estimate",
  description: "Recalculates the home-renovation subsidy estimate based on updated care level entitlement data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    careLevel: reqStr(),
    estimatedSubsidyAmount: reqDbl(),
    selfPayRatio: reqDbl(),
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
  description: "Marks a care level entitlement record as having a known discrepancy in the limit table.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    careLevelCode: reqStr(),
    monthlyLimitAmount: reqDbl(),
    effectiveFrom: reqTs(),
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
  description: "Creates a new inquiry request record from the landing page contact form.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inquiryType: reqStr(),
    submittedAt: reqTs(),
    isResponded: reqBool(),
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
  description: "Toggles the visibility state of a landing page section.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sectionKey: reqStr(),
    displayOrder: reqInt(),
    isVisible: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

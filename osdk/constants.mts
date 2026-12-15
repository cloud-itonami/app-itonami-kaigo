export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kaigo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kaigo-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kaigorobotcare" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKaigo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Giemon Kaigo Robot Care Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Giemon Kaigo home-care robot landing page, covering robot models, care-insurance benefit estimation, care-level entitlements, pricing plans, and inquiry routing." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kaigo-robot-care-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RobotModel": "entityId",
  "CareInsuranceBenefit": "entityId",
  "CareLevelEntitlement": "entityId",
  "PricingPlan": "entityId",
  "InquiryRequest": "entityId",
  "LandingPageSection": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-robot-model": {
    "objectType": "RobotModel",
    "primaryKey": "entityId"
  },
  "recalculate-benefit-estimate": {
    "objectType": "CareInsuranceBenefit",
    "primaryKey": "entityId"
  },
  "flag-entitlement-discrepancy": {
    "objectType": "CareLevelEntitlement",
    "primaryKey": "entityId"
  },
  "submit-inquiry": {
    "objectType": "InquiryRequest",
    "primaryKey": "entityId"
  },
  "toggle-section-visibility": {
    "objectType": "LandingPageSection",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

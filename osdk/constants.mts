export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kaigo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kaigo-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kaigorobotbenefit" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKaigo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Giemon Kaigo Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Giemon Kaigo home-care robot landing page, covering robot models, care-level entitlements, insurance benefit estimates, pricing plans, landing-page sections, and inquiry requests." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kaigoRobotBenefitToRepositoryAnchor",
    "fromObject": "RobotModel",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kaigoRobotBenefitToCanonicalParent",
    "fromObject": "RobotModel",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/kaigo-robot-benefit-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RobotModel": "entityId",
  "CareLevelEntitlement": "entityId",
  "InsuranceBenefitEstimate": "entityId",
  "PricingPlan": "entityId",
  "LandingPageSection": "entityId",
  "InquiryRequest": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-robot-model": {
    "objectType": "RobotModel",
    "primaryKey": "entityId"
  },
  "recalculate-benefit-estimate": {
    "objectType": "InsuranceBenefitEstimate",
    "primaryKey": "entityId"
  },
  "submit-inquiry": {
    "objectType": "InquiryRequest",
    "primaryKey": "entityId"
  },
  "toggle-section-visibility": {
    "objectType": "LandingPageSection",
    "primaryKey": "entityId"
  },
  "flag-entitlement-discrepancy": {
    "objectType": "CareLevelEntitlement",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

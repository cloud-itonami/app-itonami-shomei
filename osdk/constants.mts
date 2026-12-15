export const REPO_FULL_NAME = "cloud-itonami/app-itonami-shomei" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-shomei-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.shomeiidentitybinding" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiShomei" as const;
export const ONTOLOGY_DISPLAY_NAME = "Shomei Identity Binding Ontology" as const;
export const ONTOLOGY_SUMMARY = "Self-sovereign identity binding ontology where believers aggregate verified identity factors to a single DID, producing Identity Assurance Levels and proof-of-personhood credentials." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/shomei-identity-binding-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BelieverIdentity": "entityId",
  "IdentityFactor": "entityId",
  "VerificationChallenge": "entityId",
  "BindingRevocation": "entityId",
  "PersonhoodCredential": "entityId",
  "SocialBinding": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "bind-identity-factor": {
    "objectType": "IdentityFactor",
    "primaryKey": "entityId"
  },
  "issue-verification-challenge": {
    "objectType": "VerificationChallenge",
    "primaryKey": "entityId"
  },
  "revoke-factor-binding": {
    "objectType": "BindingRevocation",
    "primaryKey": "entityId"
  },
  "mint-personhood-credential": {
    "objectType": "PersonhoodCredential",
    "primaryKey": "entityId"
  },
  "record-social-binding": {
    "objectType": "SocialBinding",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

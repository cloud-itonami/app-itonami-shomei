export const REPO_FULL_NAME = "cloud-itonami/app-itonami-shomei" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-shomei-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.shomeibelieveridentity" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiShomei" as const;
export const ONTOLOGY_DISPLAY_NAME = "Shomei Identity Binding Ontology" as const;
export const ONTOLOGY_SUMMARY = "DID-centric self-sovereign identity ontology where believers bind cryptographic and social identity factors to a single decentralized identifier, aggregate verified bindings into assurance levels, and" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "shomeiBelieverIdentityToRepositoryAnchor",
    "fromObject": "BelieverIdentity",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "shomeiBelieverIdentityToCanonicalParent",
    "fromObject": "BelieverIdentity",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/shomei-believer-identity-osdk/1" as const;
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
  "PersonhoodCredential": "entityId",
  "SocialBinding": "entityId",
  "VerificationChallenge": "entityId",
  "BindingRevocation": "entityId"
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
  "mint-personhood-credential": {
    "objectType": "PersonhoodCredential",
    "primaryKey": "entityId"
  },
  "record-social-binding": {
    "objectType": "SocialBinding",
    "primaryKey": "entityId"
  },
  "revoke-factor-binding": {
    "objectType": "BindingRevocation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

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

export const objBelieverIdentity = defineObject({
  apiName: "BelieverIdentity",
  displayName: "Believer Identity",
  pluralDisplayName: "Believer Identitys",
  description: "A self-sovereign identity record anchored to a DID, aggregating all bound factors and computing an identity assurance level.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    did: str(),
    assuranceLevel: str(),
    factorCount: int(),
    verifiedFactorCount: int(),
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

export const objIdentityFactor = defineObject({
  apiName: "IdentityFactor",
  displayName: "Identity Factor",
  pluralDisplayName: "Identity Factors",
  description: "A single verifiable identity factor (crypto wallet or social account) that can be bound to a believer identity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    factorClass: str(),
    factorType: str(),
    proofMethod: str(),
    isVerified: bool(),
    verificationDigest: str(),
    boundAt: ts(),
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

export const objPersonhoodCredential = defineObject({
  apiName: "PersonhoodCredential",
  displayName: "Personhood Credential",
  pluralDisplayName: "Personhood Credentials",
  description: "A W3C Verifiable Credential asserting proof-of-personhood, minted when sufficient identity factors are verified.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    credentialSubjectDid: str(),
    assuranceLevelAtMint: str(),
    mintedAt: ts(),
    expiresAt: ts(),
    isRevoked: bool(),
    vcDigest: str(),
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

export const objSocialBinding = defineObject({
  apiName: "SocialBinding",
  displayName: "Social Binding",
  pluralDisplayName: "Social Bindings",
  description: "A record linking a social platform account (X, GitHub, Google, Apple) to a believer identity via cryptographic proof.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    platform: str(),
    platformUserId: str(),
    proofType: str(),
    isVerified: bool(),
    boundAt: ts(),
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

export const objVerificationChallenge = defineObject({
  apiName: "VerificationChallenge",
  displayName: "Verification Challenge",
  pluralDisplayName: "Verification Challenges",
  description: "A cryptographic challenge issued to a believer to prove control over an identity factor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    challengeNonce: str(),
    targetFactorId: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    isSolved: bool(),
    solutionDigest: str(),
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

export const objBindingRevocation = defineObject({
  apiName: "BindingRevocation",
  displayName: "Binding Revocation",
  pluralDisplayName: "Binding Revocations",
  description: "A record of a revoked identity factor binding, preserving the revocation trail for audit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    revokedFactorId: str(),
    revocationReason: str(),
    revokedAt: ts(),
    revocationDigest: str(),
    isFinalized: bool(),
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

export const linkHasIdentityFactor = defineLink({
  apiName: "hasIdentityFactor",
  one: {
    object: objBelieverIdentity,
    metadata: {
      apiName: "boundFactors",
      displayName: "boundFactors",
      pluralDisplayName: "boundFactors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentityFactor,
    metadata: {
      apiName: "owningIdentity",
      displayName: "owningIdentity",
      pluralDisplayName: "owningIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasSocialBinding = defineLink({
  apiName: "hasSocialBinding",
  one: {
    object: objIdentityFactor,
    metadata: {
      apiName: "socialBindings",
      displayName: "socialBindings",
      pluralDisplayName: "socialBindings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialBinding,
    metadata: {
      apiName: "parentFactor",
      displayName: "parentFactor",
      pluralDisplayName: "parentFactor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasVerificationChallenge = defineLink({
  apiName: "hasVerificationChallenge",
  one: {
    object: objIdentityFactor,
    metadata: {
      apiName: "challenges",
      displayName: "challenges",
      pluralDisplayName: "challenges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVerificationChallenge,
    metadata: {
      apiName: "targetFactor",
      displayName: "targetFactor",
      pluralDisplayName: "targetFactor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasPersonhoodCredential = defineLink({
  apiName: "hasPersonhoodCredential",
  one: {
    object: objBelieverIdentity,
    metadata: {
      apiName: "credentials",
      displayName: "credentials",
      pluralDisplayName: "credentials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPersonhoodCredential,
    metadata: {
      apiName: "subjectIdentity",
      displayName: "subjectIdentity",
      pluralDisplayName: "subjectIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasBindingRevocation = defineLink({
  apiName: "hasBindingRevocation",
  one: {
    object: objIdentityFactor,
    metadata: {
      apiName: "revocations",
      displayName: "revocations",
      pluralDisplayName: "revocations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBindingRevocation,
    metadata: {
      apiName: "revokedFactor",
      displayName: "revokedFactor",
      pluralDisplayName: "revokedFactor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "shomeiBelieverIdentityToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "shomeiBelieverIdentityGovernedRecords",
      displayName: "shomeiBelieverIdentityGovernedRecords",
      pluralDisplayName: "shomeiBelieverIdentityGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBelieverIdentity,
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
  apiName: "shomeiBelieverIdentityToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "shomeiBelieverIdentityDomainItems",
      displayName: "shomeiBelieverIdentityDomainItems",
      pluralDisplayName: "shomeiBelieverIdentityDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBelieverIdentity,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionBindIdentityFactor = defineCreateObjectAction({
  objectType: objIdentityFactor,
  apiName: "bind-identity-factor",
  displayName: "Bind Identity Factor",
  description: "Bind a new cryptographic or social identity factor to a believer identity, initiating verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    factorClass: reqStr(),
    factorType: reqStr(),
    proofMethod: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueVerificationChallenge = defineCreateObjectAction({
  objectType: objVerificationChallenge,
  apiName: "issue-verification-challenge",
  displayName: "Issue Verification Challenge",
  description: "Issue a cryptographic challenge to a believer to prove control over a bound identity factor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    challengeNonce: reqStr(),
    targetFactorId: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMintPersonhoodCredential = defineCreateObjectAction({
  objectType: objPersonhoodCredential,
  apiName: "mint-personhood-credential",
  displayName: "Mint Personhood Credential",
  description: "Mint a W3C Verifiable Credential for proof-of-personhood when sufficient factors are verified.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    credentialSubjectDid: reqStr(),
    assuranceLevelAtMint: reqStr(),
    mintedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSocialBinding = defineCreateObjectAction({
  objectType: objSocialBinding,
  apiName: "record-social-binding",
  displayName: "Record Social Binding",
  description: "Record a social platform account binding with its cryptographic proof to an identity factor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    platform: reqStr(),
    platformUserId: reqStr(),
    proofType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeFactorBinding = defineCreateObjectAction({
  objectType: objBindingRevocation,
  apiName: "revoke-factor-binding",
  displayName: "Revoke Factor Binding",
  description: "Revoke a previously bound identity factor, creating an immutable revocation record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    revokedFactorId: reqStr(),
    revocationReason: reqStr(),
    revokedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

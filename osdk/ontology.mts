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
  description: "Common governed interface for cloud-itonami/app-itonami-shomei under ADR-2608130100 and ADR-0093.",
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

export const objBelieverIdentity = defineObject({
  apiName: "BelieverIdentity",
  displayName: "Believer Identity",
  pluralDisplayName: "Believer Identitys",
  description: "A self-sovereign identity record bound to a single DID, aggregating all verified identity factors for one person.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didIdentifier: str(),
    assuranceLevel: str(),
    personhoodSignal: bool(),
    bindingTimestamp: ts(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentityFactor = defineObject({
  apiName: "IdentityFactor",
  displayName: "Identity Factor",
  pluralDisplayName: "Identity Factors",
  description: "A single verifiable identity factor (crypto wallet, SNS account, passkey, etc.) that can be bound to a believer's DID.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    factorClass: str(),
    proofMethod: str(),
    isSelfSovereign: bool(),
    verificationStatus: str(),
    boundAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerificationChallenge = defineObject({
  apiName: "VerificationChallenge",
  displayName: "Verification Challenge",
  pluralDisplayName: "Verification Challenges",
  description: "A cryptographic challenge issued to prove possession or control of an identity factor before binding.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    challengeNonce: str(),
    challengeExpiry: ts(),
    challengeIssuedAt: ts(),
    isAnswered: bool(),
    responseHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBindingRevocation = defineObject({
  apiName: "BindingRevocation",
  displayName: "Binding Revocation",
  pluralDisplayName: "Binding Revocations",
  description: "A record of a revoked identity factor binding, preserving the revocation event for audit and credential invalidation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    revocationReason: str(),
    revokedAt: ts(),
    revocationSignature: str(),
    propagatedToCredentials: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPersonhoodCredential = defineObject({
  apiName: "PersonhoodCredential",
  displayName: "Personhood Credential",
  pluralDisplayName: "Personhood Credentials",
  description: "A W3C Verifiable Credential asserting proof-of-personhood derived from aggregated identity factors.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    credentialSubject: str(),
    credentialIssuer: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    factorCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialBinding = defineObject({
  apiName: "SocialBinding",
  displayName: "Social Binding",
  pluralDisplayName: "Social Bindings",
  description: "A binding record linking an external social platform account (X, GitHub, Google, Apple) to a believer's identity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    platformName: str(),
    platformSubject: str(),
    bindingProofType: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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
      apiName: "parentIdentity",
      displayName: "parentIdentity",
      pluralDisplayName: "parentIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRequiresChallenge = defineLink({
  apiName: "requiresChallenge",
  one: {
    object: objIdentityFactor,
    metadata: {
      apiName: "pendingChallenges",
      displayName: "pendingChallenges",
      pluralDisplayName: "pendingChallenges",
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

export const linkRevokesBinding = defineLink({
  apiName: "revokesBinding",
  one: {
    object: objBindingRevocation,
    metadata: {
      apiName: "revokedFactors",
      displayName: "revokedFactors",
      pluralDisplayName: "revokedFactors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentityFactor,
    metadata: {
      apiName: "sourceRevocation",
      displayName: "sourceRevocation",
      pluralDisplayName: "sourceRevocation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIssuesCredential = defineLink({
  apiName: "issuesCredential",
  one: {
    object: objBelieverIdentity,
    metadata: {
      apiName: "issuedCredentials",
      displayName: "issuedCredentials",
      pluralDisplayName: "issuedCredentials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPersonhoodCredential,
    metadata: {
      apiName: "issuingIdentity",
      displayName: "issuingIdentity",
      pluralDisplayName: "issuingIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContainsSocialBinding = defineLink({
  apiName: "containsSocialBinding",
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

export const actionBindIdentityFactor = defineCreateObjectAction({
  objectType: objIdentityFactor,
  apiName: "bind-identity-factor",
  displayName: "Bind Identity Factor",
  description: "Bind a new identity factor to a believer's DID after successful challenge verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    factorClass: reqStr(),
    proofMethod: reqStr(),
    isSelfSovereign: reqBool(),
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
  description: "Issue a cryptographic challenge to prove control of an identity factor before binding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    challengeNonce: reqStr(),
    challengeExpiry: reqTs(),
    challengeIssuedAt: reqTs(),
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
  description: "Revoke a previously bound identity factor, invalidating dependent credentials.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    revocationReason: reqStr(),
    revokedAt: reqTs(),
    revocationSignature: reqStr(),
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
  description: "Issue a W3C Verifiable Credential for proof-of-personhood based on aggregated verified factors.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    credentialSubject: reqStr(),
    credentialIssuer: reqStr(),
    issuedAt: reqTs(),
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
  description: "Record a social platform account binding with its verification proof.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    platformName: reqStr(),
    platformSubject: reqStr(),
    bindingProofType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

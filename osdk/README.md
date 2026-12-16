<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-shomei — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-shomei-v1`
- **Display Name**: Shomei Identity Binding Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `shomeiBelieverIdentityToRepositoryAnchor` -> `gov.RepositoryAnchor`, `shomeiBelieverIdentityToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `BelieverIdentity` (PK: `entityId`) — A self-sovereign identity record anchored to a DID, aggregating all bound factors and computing an identity assurance level.
- `IdentityFactor` (PK: `entityId`) — A single verifiable identity factor (crypto wallet or social account) that can be bound to a believer identity.
- `PersonhoodCredential` (PK: `entityId`) — A W3C Verifiable Credential asserting proof-of-personhood, minted when sufficient identity factors are verified.
- `SocialBinding` (PK: `entityId`) — A record linking a social platform account (X, GitHub, Google, Apple) to a believer identity via cryptographic proof.
- `VerificationChallenge` (PK: `entityId`) — A cryptographic challenge issued to a believer to prove control over an identity factor.
- `BindingRevocation` (PK: `entityId`) — A record of a revoked identity factor binding, preserving the revocation trail for audit.

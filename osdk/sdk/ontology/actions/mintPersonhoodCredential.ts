import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace mintPersonhoodCredential {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    credentialIssuer: {
      displayName: 'CredentialIssuer';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    credentialSubject: {
      displayName: 'CredentialSubject';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expiresAt: {
      displayName: 'ExpiresAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    factorCount: {
      displayName: 'FactorCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Issue a W3C Verifiable Credential for proof-of-personhood based on aggregated verified factors.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly credentialIssuer: ActionParam.PrimitiveType<'string'>;

    readonly credentialSubject: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly factorCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issue a W3C Verifiable Credential for proof-of-personhood based on aggregated verified factors.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: mintPersonhoodCredential.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<mintPersonhoodCredential.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issue a W3C Verifiable Credential for proof-of-personhood based on aggregated verified factors.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} credentialIssuer
 * @param {ActionParam.PrimitiveType<"string">} credentialSubject
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiresAt]
 * @param {ActionParam.PrimitiveType<"integer">} [factorCount]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface mintPersonhoodCredential extends ActionDefinition<mintPersonhoodCredential.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'mintPersonhoodCredential';
    description: 'Issue a W3C Verifiable Credential for proof-of-personhood based on aggregated verified factors.';
    displayName: 'Mint Personhood Credential';
    modifiedEntities: {
      PersonhoodCredential: {
        created: true;
        modified: false;
      };
    };
    parameters: mintPersonhoodCredential.ParamsDefinition;
    rid: 'ri.action.mint-personhood-credential';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'mint-personhood-credential';

    signatures: mintPersonhoodCredential.Signatures;
  };
  apiName: 'mintPersonhoodCredential';
  type: 'action';
  unsanitizedApiName: 'mint-personhood-credential';
  osdkMetadata: typeof $osdkMetadata;
}

export const mintPersonhoodCredential: mintPersonhoodCredential = {
  apiName: 'mintPersonhoodCredential',
  type: 'action',
  unsanitizedApiName: 'mint-personhood-credential',
  osdkMetadata: $osdkMetadata,
};

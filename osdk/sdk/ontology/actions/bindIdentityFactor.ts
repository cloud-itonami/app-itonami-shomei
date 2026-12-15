import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace bindIdentityFactor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    boundAt: {
      displayName: 'BoundAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    factorClass: {
      displayName: 'FactorClass';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSelfSovereign: {
      displayName: 'IsSelfSovereign';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    proofMethod: {
      displayName: 'ProofMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    verificationStatus: {
      displayName: 'VerificationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Bind a new identity factor to a believer's DID after successful challenge verification.
   */
  export interface Params {
    readonly boundAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly factorClass: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSelfSovereign: ActionParam.PrimitiveType<'boolean'>;

    readonly proofMethod: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationStatus?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Bind a new identity factor to a believer's DID after successful challenge verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: bindIdentityFactor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<bindIdentityFactor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Bind a new identity factor to a believer's DID after successful challenge verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [boundAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} factorClass
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isSelfSovereign
 * @param {ActionParam.PrimitiveType<"string">} proofMethod
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [verificationStatus]
 */
export interface bindIdentityFactor extends ActionDefinition<bindIdentityFactor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'bindIdentityFactor';
    description: "Bind a new identity factor to a believer's DID after successful challenge verification.";
    displayName: 'Bind Identity Factor';
    modifiedEntities: {
      IdentityFactor: {
        created: true;
        modified: false;
      };
    };
    parameters: bindIdentityFactor.ParamsDefinition;
    rid: 'ri.action.bind-identity-factor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'bind-identity-factor';

    signatures: bindIdentityFactor.Signatures;
  };
  apiName: 'bindIdentityFactor';
  type: 'action';
  unsanitizedApiName: 'bind-identity-factor';
  osdkMetadata: typeof $osdkMetadata;
}

export const bindIdentityFactor: bindIdentityFactor = {
  apiName: 'bindIdentityFactor',
  type: 'action',
  unsanitizedApiName: 'bind-identity-factor',
  osdkMetadata: $osdkMetadata,
};

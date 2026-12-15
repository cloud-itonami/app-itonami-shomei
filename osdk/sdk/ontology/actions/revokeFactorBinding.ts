import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revokeFactorBinding {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    propagatedToCredentials: {
      displayName: 'PropagatedToCredentials';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    revocationReason: {
      displayName: 'RevocationReason';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    revocationSignature: {
      displayName: 'RevocationSignature';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    revokedAt: {
      displayName: 'RevokedAt';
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
   * Revoke a previously bound identity factor, invalidating dependent credentials.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly propagatedToCredentials?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly revocationReason: ActionParam.PrimitiveType<'string'>;

    readonly revocationSignature: ActionParam.PrimitiveType<'string'>;

    readonly revokedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Revoke a previously bound identity factor, invalidating dependent credentials.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeFactorBinding.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeFactorBinding.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Revoke a previously bound identity factor, invalidating dependent credentials.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [propagatedToCredentials]
 * @param {ActionParam.PrimitiveType<"string">} revocationReason
 * @param {ActionParam.PrimitiveType<"string">} revocationSignature
 * @param {ActionParam.PrimitiveType<"timestamp">} revokedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokeFactorBinding extends ActionDefinition<revokeFactorBinding.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeFactorBinding';
    description: 'Revoke a previously bound identity factor, invalidating dependent credentials.';
    displayName: 'Revoke Factor Binding';
    modifiedEntities: {
      BindingRevocation: {
        created: true;
        modified: false;
      };
    };
    parameters: revokeFactorBinding.ParamsDefinition;
    rid: 'ri.action.revoke-factor-binding';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-factor-binding';

    signatures: revokeFactorBinding.Signatures;
  };
  apiName: 'revokeFactorBinding';
  type: 'action';
  unsanitizedApiName: 'revoke-factor-binding';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeFactorBinding: revokeFactorBinding = {
  apiName: 'revokeFactorBinding',
  type: 'action',
  unsanitizedApiName: 'revoke-factor-binding',
  osdkMetadata: $osdkMetadata,
};

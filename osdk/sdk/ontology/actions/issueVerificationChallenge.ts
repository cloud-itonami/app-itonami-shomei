import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueVerificationChallenge {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    challengeExpiry: {
      displayName: 'ChallengeExpiry';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    challengeIssuedAt: {
      displayName: 'ChallengeIssuedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    challengeNonce: {
      displayName: 'ChallengeNonce';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAnswered: {
      displayName: 'IsAnswered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    responseHash: {
      displayName: 'ResponseHash';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Issue a cryptographic challenge to prove control of an identity factor before binding.
   */
  export interface Params {
    readonly challengeExpiry: ActionParam.PrimitiveType<'timestamp'>;

    readonly challengeIssuedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly challengeNonce: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAnswered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly responseHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issue a cryptographic challenge to prove control of an identity factor before binding.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueVerificationChallenge.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueVerificationChallenge.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issue a cryptographic challenge to prove control of an identity factor before binding.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} challengeExpiry
 * @param {ActionParam.PrimitiveType<"timestamp">} challengeIssuedAt
 * @param {ActionParam.PrimitiveType<"string">} challengeNonce
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAnswered]
 * @param {ActionParam.PrimitiveType<"string">} [responseHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueVerificationChallenge extends ActionDefinition<issueVerificationChallenge.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueVerificationChallenge';
    description: 'Issue a cryptographic challenge to prove control of an identity factor before binding.';
    displayName: 'Issue Verification Challenge';
    modifiedEntities: {
      VerificationChallenge: {
        created: true;
        modified: false;
      };
    };
    parameters: issueVerificationChallenge.ParamsDefinition;
    rid: 'ri.action.issue-verification-challenge';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-verification-challenge';

    signatures: issueVerificationChallenge.Signatures;
  };
  apiName: 'issueVerificationChallenge';
  type: 'action';
  unsanitizedApiName: 'issue-verification-challenge';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueVerificationChallenge: issueVerificationChallenge = {
  apiName: 'issueVerificationChallenge',
  type: 'action',
  unsanitizedApiName: 'issue-verification-challenge',
  osdkMetadata: $osdkMetadata,
};

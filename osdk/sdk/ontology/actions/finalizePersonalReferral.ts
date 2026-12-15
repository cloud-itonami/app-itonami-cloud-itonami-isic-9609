import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizePersonalReferral {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commissionRate: {
      displayName: 'CommissionRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dataSovereigntyFlag: {
      displayName: 'DataSovereigntyFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    operatorLicenseId: {
      displayName: 'OperatorLicenseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    referralDate: {
      displayName: 'ReferralDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    referralStatus: {
      displayName: 'ReferralStatus';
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
  };

  /**
   * Finalize a personal-referral or introduction linking a patron to a qualified operator.
   */
  export interface Params {
    readonly commissionRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dataSovereigntyFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operatorLicenseId: ActionParam.PrimitiveType<'string'>;

    readonly referralDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly referralStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalize a personal-referral or introduction linking a patron to a qualified operator.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizePersonalReferral.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizePersonalReferral.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalize a personal-referral or introduction linking a patron to a qualified operator.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [commissionRate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [dataSovereigntyFlag]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} operatorLicenseId
 * @param {ActionParam.PrimitiveType<"timestamp">} referralDate
 * @param {ActionParam.PrimitiveType<"string">} referralStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizePersonalReferral extends ActionDefinition<finalizePersonalReferral.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizePersonalReferral';
    description: 'Finalize a personal-referral or introduction linking a patron to a qualified operator.';
    displayName: 'Finalize Personal Referral';
    modifiedEntities: {
      ReferralRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizePersonalReferral.ParamsDefinition;
    rid: 'ri.action.finalize-personal-referral';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-personal-referral';

    signatures: finalizePersonalReferral.Signatures;
  };
  apiName: 'finalizePersonalReferral';
  type: 'action';
  unsanitizedApiName: 'finalize-personal-referral';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizePersonalReferral: finalizePersonalReferral = {
  apiName: 'finalizePersonalReferral',
  type: 'action',
  unsanitizedApiName: 'finalize-personal-referral',
  osdkMetadata: $osdkMetadata,
};

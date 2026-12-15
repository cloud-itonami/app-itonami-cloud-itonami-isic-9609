import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateBackgroundScreening {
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
    flagCount: {
      displayName: 'FlagCount';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    resultStatus: {
      displayName: 'ResultStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    screeningDate: {
      displayName: 'ScreeningDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    screeningType: {
      displayName: 'ScreeningType';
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
   * Trigger a background-check screening for an operator or patron.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flagCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly resultStatus: ActionParam.PrimitiveType<'string'>;

    readonly screeningDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly screeningType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger a background-check screening for an operator or patron.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateBackgroundScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateBackgroundScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger a background-check screening for an operator or patron.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [flagCount]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} resultStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} screeningDate
 * @param {ActionParam.PrimitiveType<"string">} screeningType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateBackgroundScreening extends ActionDefinition<initiateBackgroundScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateBackgroundScreening';
    description: 'Trigger a background-check screening for an operator or patron.';
    displayName: 'Initiate Background Screening';
    modifiedEntities: {
      BackgroundScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateBackgroundScreening.ParamsDefinition;
    rid: 'ri.action.initiate-background-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-background-screening';

    signatures: initiateBackgroundScreening.Signatures;
  };
  apiName: 'initiateBackgroundScreening';
  type: 'action';
  unsanitizedApiName: 'initiate-background-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateBackgroundScreening: initiateBackgroundScreening = {
  apiName: 'initiateBackgroundScreening',
  type: 'action',
  unsanitizedApiName: 'initiate-background-screening',
  osdkMetadata: $osdkMetadata,
};

import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagEntitlementDiscrepancy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    careLevelCode: {
      displayName: 'CareLevelCode';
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
    effectiveFrom: {
      displayName: 'EffectiveFrom';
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
    hasKnownDiscrepancy: {
      displayName: 'HasKnownDiscrepancy';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    monthlyLimitAmount: {
      displayName: 'MonthlyLimitAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Marks a care level entitlement record as having a known discrepancy in the limit table.
   */
  export interface Params {
    readonly careLevelCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveFrom: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasKnownDiscrepancy?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly monthlyLimitAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a care level entitlement record as having a known discrepancy in the limit table.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagEntitlementDiscrepancy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagEntitlementDiscrepancy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a care level entitlement record as having a known discrepancy in the limit table.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} careLevelCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} effectiveFrom
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasKnownDiscrepancy]
 * @param {ActionParam.PrimitiveType<"double">} monthlyLimitAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagEntitlementDiscrepancy extends ActionDefinition<flagEntitlementDiscrepancy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagEntitlementDiscrepancy';
    description: 'Marks a care level entitlement record as having a known discrepancy in the limit table.';
    displayName: 'Flag Entitlement Discrepancy';
    modifiedEntities: {
      CareLevelEntitlement: {
        created: true;
        modified: false;
      };
    };
    parameters: flagEntitlementDiscrepancy.ParamsDefinition;
    rid: 'ri.action.flag-entitlement-discrepancy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-entitlement-discrepancy';

    signatures: flagEntitlementDiscrepancy.Signatures;
  };
  apiName: 'flagEntitlementDiscrepancy';
  type: 'action';
  unsanitizedApiName: 'flag-entitlement-discrepancy';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagEntitlementDiscrepancy: flagEntitlementDiscrepancy = {
  apiName: 'flagEntitlementDiscrepancy',
  type: 'action',
  unsanitizedApiName: 'flag-entitlement-discrepancy',
  osdkMetadata: $osdkMetadata,
};

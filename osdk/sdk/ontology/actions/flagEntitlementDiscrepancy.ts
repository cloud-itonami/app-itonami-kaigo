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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    careLevel: {
      displayName: 'CareLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    copayRatio: {
      displayName: 'CopayRatio';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    monthlyLimit: {
      displayName: 'MonthlyLimit';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Marks a CareLevelEntitlement row as suspect by recording a discrepancy note, used when the 2-tier offset in the entitlement table is detected.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly careLevel: ActionParam.PrimitiveType<'string'>;

    readonly copayRatio: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly monthlyLimit: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a CareLevelEntitlement row as suspect by recording a discrepancy note, used when the 2-tier offset in the entitlement table is detected.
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
 * Marks a CareLevelEntitlement row as suspect by recording a discrepancy note, used when the 2-tier offset in the entitlement table is detected.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} careLevel
 * @param {ActionParam.PrimitiveType<"double">} copayRatio
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"double">} monthlyLimit
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagEntitlementDiscrepancy extends ActionDefinition<flagEntitlementDiscrepancy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagEntitlementDiscrepancy';
    description: 'Marks a CareLevelEntitlement row as suspect by recording a discrepancy note, used when the 2-tier offset in the entitlement table is detected.';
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

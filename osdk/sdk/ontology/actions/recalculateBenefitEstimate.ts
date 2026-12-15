import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recalculateBenefitEstimate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    careLevel: {
      displayName: 'CareLevel';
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
    estimatedSubsidyAmount: {
      displayName: 'EstimatedSubsidyAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isEstimateOnly: {
      displayName: 'IsEstimateOnly';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    municipalityCode: {
      displayName: 'MunicipalityCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    selfPayRatio: {
      displayName: 'SelfPayRatio';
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
   * Recalculates the home-renovation subsidy estimate based on updated care level entitlement data.
   */
  export interface Params {
    readonly careLevel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedSubsidyAmount: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEstimateOnly?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly municipalityCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly selfPayRatio: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recalculates the home-renovation subsidy estimate based on updated care level entitlement data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recalculateBenefitEstimate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recalculateBenefitEstimate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recalculates the home-renovation subsidy estimate based on updated care level entitlement data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} careLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} estimatedSubsidyAmount
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEstimateOnly]
 * @param {ActionParam.PrimitiveType<"string">} [municipalityCode]
 * @param {ActionParam.PrimitiveType<"double">} selfPayRatio
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recalculateBenefitEstimate extends ActionDefinition<recalculateBenefitEstimate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recalculateBenefitEstimate';
    description: 'Recalculates the home-renovation subsidy estimate based on updated care level entitlement data.';
    displayName: 'Recalculate Benefit Estimate';
    modifiedEntities: {
      CareInsuranceBenefit: {
        created: true;
        modified: false;
      };
    };
    parameters: recalculateBenefitEstimate.ParamsDefinition;
    rid: 'ri.action.recalculate-benefit-estimate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'recalculate-benefit-estimate';

    signatures: recalculateBenefitEstimate.Signatures;
  };
  apiName: 'recalculateBenefitEstimate';
  type: 'action';
  unsanitizedApiName: 'recalculate-benefit-estimate';
  osdkMetadata: typeof $osdkMetadata;
}

export const recalculateBenefitEstimate: recalculateBenefitEstimate = {
  apiName: 'recalculateBenefitEstimate',
  type: 'action',
  unsanitizedApiName: 'recalculate-benefit-estimate',
  osdkMetadata: $osdkMetadata,
};

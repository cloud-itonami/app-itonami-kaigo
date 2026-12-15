import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishRobotModel {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    careScenario: {
      displayName: 'CareScenario';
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
    isAvailable: {
      displayName: 'IsAvailable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    modelCode: {
      displayName: 'ModelCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    productName: {
      displayName: 'ProductName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    releaseDate: {
      displayName: 'ReleaseDate';
      multiplicity: false;
      nullable: true;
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
   * Publishes a robot model to the landing page, making it visible in the product introduction section.
   */
  export interface Params {
    readonly careScenario: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAvailable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly modelCode: ActionParam.PrimitiveType<'string'>;

    readonly productName: ActionParam.PrimitiveType<'string'>;

    readonly releaseDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes a robot model to the landing page, making it visible in the product introduction section.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishRobotModel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishRobotModel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes a robot model to the landing page, making it visible in the product introduction section.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} careScenario
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAvailable]
 * @param {ActionParam.PrimitiveType<"string">} modelCode
 * @param {ActionParam.PrimitiveType<"string">} productName
 * @param {ActionParam.PrimitiveType<"timestamp">} [releaseDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishRobotModel extends ActionDefinition<publishRobotModel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishRobotModel';
    description: 'Publishes a robot model to the landing page, making it visible in the product introduction section.';
    displayName: 'Publish Robot Model';
    modifiedEntities: {
      RobotModel: {
        created: true;
        modified: false;
      };
    };
    parameters: publishRobotModel.ParamsDefinition;
    rid: 'ri.action.publish-robot-model';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-robot-model';

    signatures: publishRobotModel.Signatures;
  };
  apiName: 'publishRobotModel';
  type: 'action';
  unsanitizedApiName: 'publish-robot-model';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishRobotModel: publishRobotModel = {
  apiName: 'publishRobotModel',
  type: 'action',
  unsanitizedApiName: 'publish-robot-model',
  osdkMetadata: $osdkMetadata,
};

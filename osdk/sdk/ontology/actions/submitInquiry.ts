import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitInquiry {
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
    inquiryType: {
      displayName: 'InquiryType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isResponded: {
      displayName: 'IsResponded';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    responseDeadline: {
      displayName: 'ResponseDeadline';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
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
   * Creates a new inquiry request record from the landing page contact form.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inquiryType: ActionParam.PrimitiveType<'string'>;

    readonly isResponded: ActionParam.PrimitiveType<'boolean'>;

    readonly responseDeadline?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly submittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new inquiry request record from the landing page contact form.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitInquiry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitInquiry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new inquiry request record from the landing page contact form.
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
 * @param {ActionParam.PrimitiveType<"string">} inquiryType
 * @param {ActionParam.PrimitiveType<"boolean">} isResponded
 * @param {ActionParam.PrimitiveType<"timestamp">} [responseDeadline]
 * @param {ActionParam.PrimitiveType<"timestamp">} submittedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitInquiry extends ActionDefinition<submitInquiry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitInquiry';
    description: 'Creates a new inquiry request record from the landing page contact form.';
    displayName: 'Submit Inquiry';
    modifiedEntities: {
      InquiryRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: submitInquiry.ParamsDefinition;
    rid: 'ri.action.submit-inquiry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-inquiry';

    signatures: submitInquiry.Signatures;
  };
  apiName: 'submitInquiry';
  type: 'action';
  unsanitizedApiName: 'submit-inquiry';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitInquiry: submitInquiry = {
  apiName: 'submitInquiry',
  type: 'action',
  unsanitizedApiName: 'submit-inquiry',
  osdkMetadata: $osdkMetadata,
};

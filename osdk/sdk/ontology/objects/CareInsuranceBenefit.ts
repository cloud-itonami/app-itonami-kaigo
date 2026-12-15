import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CareLevelEntitlement } from './CareLevelEntitlement.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CareInsuranceBenefit {
  export type PropertyKeys =
    | 'careLevel'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'estimatedSubsidyAmount'
    | 'executionMode'
    | 'governanceStatus'
    | 'isEstimateOnly'
    | 'municipalityCode'
    | 'selfPayRatio'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly careLevelEntitlements: CareLevelEntitlement.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CareLevel'
     */
    readonly careLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EstimatedSubsidyAmount'
     */
    readonly estimatedSubsidyAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsEstimateOnly'
     */
    readonly isEstimateOnly: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MunicipalityCode'
     */
    readonly municipalityCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SelfPayRatio'
     */
    readonly selfPayRatio: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CareInsuranceBenefit, CareInsuranceBenefit.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CareInsuranceBenefit.Props = keyof CareInsuranceBenefit.Props,
  > = $Osdk.Instance<CareInsuranceBenefit, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CareInsuranceBenefit.Props = keyof CareInsuranceBenefit.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CareInsuranceBenefit extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CareInsuranceBenefit';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CareInsuranceBenefit.ObjectSet;
    props: CareInsuranceBenefit.Props;
    linksType: CareInsuranceBenefit.Links;
    strictProps: CareInsuranceBenefit.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CareInsuranceBenefit';
    description: 'A calculated estimate of the home-renovation cost subsidy (住宅改修費給付) available under long-term care insurance.';
    displayName: 'Care Insurance Benefit';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      careLevelEntitlements: $ObjectMetadata.Link<CareLevelEntitlement, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CareLevel'
       */
      careLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedSubsidyAmount'
       */
      estimatedSubsidyAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsEstimateOnly'
       */
      isEstimateOnly: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MunicipalityCode'
       */
      municipalityCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SelfPayRatio'
       */
      selfPayRatio: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CareInsuranceBenefit';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CareInsuranceBenefit = {
  type: 'object',
  apiName: 'CareInsuranceBenefit',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CareInsuranceBenefit',
  },
} satisfies CareInsuranceBenefit & { internalDoNotUseMetadata: { rid: string } } as CareInsuranceBenefit;

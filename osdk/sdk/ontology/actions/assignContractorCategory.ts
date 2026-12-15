import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignContractorCategory {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    categoryCode: {
      displayName: 'CategoryCode';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    minimumCapacity: {
      displayName: 'MinimumCapacity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationFee: {
      displayName: 'RegistrationFee';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Assigns or updates a contractor category (A/B/C/D) to a supplier registration, applying the gov.ls fee schedule gate.
   */
  export interface Params {
    readonly categoryCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly minimumCapacity: ActionParam.PrimitiveType<'string'>;

    readonly registrationFee: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns or updates a contractor category (A/B/C/D) to a supplier registration, applying the gov.ls fee schedule gate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignContractorCategory.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignContractorCategory.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns or updates a contractor category (A/B/C/D) to a supplier registration, applying the gov.ls fee schedule gate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} categoryCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} minimumCapacity
 * @param {ActionParam.PrimitiveType<"integer">} registrationFee
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignContractorCategory extends ActionDefinition<assignContractorCategory.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignContractorCategory';
    description: 'Assigns or updates a contractor category (A/B/C/D) to a supplier registration, applying the gov.ls fee schedule gate.';
    displayName: 'Assign Contractor Category';
    modifiedEntities: {
      ContractorCategory: {
        created: true;
        modified: false;
      };
    };
    parameters: assignContractorCategory.ParamsDefinition;
    rid: 'ri.action.assign-contractor-category';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-contractor-category';

    signatures: assignContractorCategory.Signatures;
  };
  apiName: 'assignContractorCategory';
  type: 'action';
  unsanitizedApiName: 'assign-contractor-category';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignContractorCategory: assignContractorCategory = {
  apiName: 'assignContractorCategory',
  type: 'action',
  unsanitizedApiName: 'assign-contractor-category',
  osdkMetadata: $osdkMetadata,
};

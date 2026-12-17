import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objIntakeRecord = defineObject({
  apiName: "IntakeRecord",
  displayName: "Intake Record",
  pluralDisplayName: "Intake Records",
  description: "A personal-service intake record capturing the initial request from a patron for a personal-service activity under ISIC 9609.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    patronName: str(),
    serviceCategory: str(),
    requestedDate: ts(),
    jurisdictionCode: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Regulatory Assessment",
  pluralDisplayName: "Regulatory Assessments",
  description: "Per-jurisdiction consumer-protection and cooling-off regulatory assessment attached to an intake record.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentDate: ts(),
    coolingOffDays: int(),
    complianceStatus: str(),
    riskScore: dbl(),
    notes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBackgroundScreening = defineObject({
  apiName: "BackgroundScreening",
  displayName: "Background Screening",
  pluralDisplayName: "Background Screenings",
  description: "Background-check screening record for a personal-service operator or patron.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningDate: ts(),
    screeningType: str(),
    resultStatus: str(),
    flagCount: int(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReferralRecord = defineObject({
  apiName: "ReferralRecord",
  displayName: "Referral Record",
  pluralDisplayName: "Referral Records",
  description: "Personal-referral or introduction finalization record linking a patron to a qualified operator.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    referralDate: ts(),
    operatorLicenseId: str(),
    referralStatus: str(),
    commissionRate: dbl(),
    dataSovereigntyFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorProfile = defineObject({
  apiName: "OperatorProfile",
  displayName: "Operator Profile",
  pluralDisplayName: "Operator Profiles",
  description: "Profile of a qualified, licensed personal-service operator registered in the actor system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    licenseNumber: str(),
    registrationDate: ts(),
    serviceAreas: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceLedgerEntry = defineObject({
  apiName: "GovernanceLedgerEntry",
  displayName: "Governance Ledger Entry",
  pluralDisplayName: "Governance Ledger Entrys",
  description: "Immutable audit-ledger entry recording a governance decision or state transition in the actor pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryTimestamp: ts(),
    actionType: str(),
    actorId: str(),
    decisionOutcome: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIntakeHasAssessment = defineLink({
  apiName: "intakeHasAssessment",
  one: {
    object: objIntakeRecord,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "intakeRecord",
      displayName: "intakeRecord",
      pluralDisplayName: "intakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIntakeTriggersScreening = defineLink({
  apiName: "intakeTriggersScreening",
  one: {
    object: objIntakeRecord,
    metadata: {
      apiName: "screenings",
      displayName: "screenings",
      pluralDisplayName: "screenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBackgroundScreening,
    metadata: {
      apiName: "intakeRecord",
      displayName: "intakeRecord",
      pluralDisplayName: "intakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScreeningLinksToOperator = defineLink({
  apiName: "screeningLinksToOperator",
  one: {
    object: objBackgroundScreening,
    metadata: {
      apiName: "operatorProfiles",
      displayName: "operatorProfiles",
      pluralDisplayName: "operatorProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorProfile,
    metadata: {
      apiName: "screening",
      displayName: "screening",
      pluralDisplayName: "screening",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIntakeProducesReferral = defineLink({
  apiName: "intakeProducesReferral",
  one: {
    object: objIntakeRecord,
    metadata: {
      apiName: "referrals",
      displayName: "referrals",
      pluralDisplayName: "referrals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReferralRecord,
    metadata: {
      apiName: "intakeRecord",
      displayName: "intakeRecord",
      pluralDisplayName: "intakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReferralAssignsOperator = defineLink({
  apiName: "referralAssignsOperator",
  one: {
    object: objReferralRecord,
    metadata: {
      apiName: "operatorProfiles",
      displayName: "operatorProfiles",
      pluralDisplayName: "operatorProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorProfile,
    metadata: {
      apiName: "referral",
      displayName: "referral",
      pluralDisplayName: "referral",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateIntakeRecord = defineCreateObjectAction({
  objectType: objIntakeRecord,
  apiName: "create-intake-record",
  displayName: "Create Intake Record",
  description: "Create a new personal-service intake record from a patron request.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    patronName: reqStr(),
    serviceCategory: reqStr(),
    requestedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunRegulatoryAssessment = defineCreateObjectAction({
  objectType: objRegulatoryAssessment,
  apiName: "run-regulatory-assessment",
  displayName: "Run Regulatory Assessment",
  description: "Execute a per-jurisdiction consumer-protection and cooling-off regulatory assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentDate: reqTs(),
    coolingOffDays: reqInt(),
    complianceStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateBackgroundScreening = defineCreateObjectAction({
  objectType: objBackgroundScreening,
  apiName: "initiate-background-screening",
  displayName: "Initiate Background Screening",
  description: "Trigger a background-check screening for an operator or patron.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningDate: reqTs(),
    screeningType: reqStr(),
    resultStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizePersonalReferral = defineCreateObjectAction({
  objectType: objReferralRecord,
  apiName: "finalize-personal-referral",
  displayName: "Finalize Personal Referral",
  description: "Finalize a personal-referral or introduction linking a patron to a qualified operator.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    referralDate: reqTs(),
    operatorLicenseId: reqStr(),
    referralStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterOperatorProfile = defineCreateObjectAction({
  objectType: objOperatorProfile,
  apiName: "register-operator-profile",
  displayName: "Register Operator Profile",
  description: "Register a new qualified, licensed personal-service operator in the system.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    licenseNumber: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendGovernanceLedgerEntry = defineCreateObjectAction({
  objectType: objGovernanceLedgerEntry,
  apiName: "append-governance-ledger-entry",
  displayName: "Append Governance Ledger Entry",
  description: "Append an immutable audit-ledger entry recording a governance decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryTimestamp: reqTs(),
    actionType: reqStr(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

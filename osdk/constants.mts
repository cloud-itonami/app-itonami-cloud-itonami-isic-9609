export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9609" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-960-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.personalserviceactor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9609" as const;
export const ONTOLOGY_DISPLAY_NAME = "Personal Service Actor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 9609 personal-service-provider actor covering intake, regulatory assessment, background screening, and referral finalization with data-sovereignty governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/personal-service-actor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IntakeRecord": "entityId",
  "RegulatoryAssessment": "entityId",
  "BackgroundScreening": "entityId",
  "ReferralRecord": "entityId",
  "OperatorProfile": "entityId",
  "GovernanceLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-intake-record": {
    "objectType": "IntakeRecord",
    "primaryKey": "entityId"
  },
  "run-regulatory-assessment": {
    "objectType": "RegulatoryAssessment",
    "primaryKey": "entityId"
  },
  "initiate-background-screening": {
    "objectType": "BackgroundScreening",
    "primaryKey": "entityId"
  },
  "finalize-personal-referral": {
    "objectType": "ReferralRecord",
    "primaryKey": "entityId"
  },
  "register-operator-profile": {
    "objectType": "OperatorProfile",
    "primaryKey": "entityId"
  },
  "append-governance-ledger-entry": {
    "objectType": "GovernanceLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

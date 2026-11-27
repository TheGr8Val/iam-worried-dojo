# Cloud IAM, storage y monitoreo

- [Managed identities for Azure resources](https://learn.microsoft.com/entra/identity/managed-identities-azure-resources/overview)
- [Workload identities](https://learn.microsoft.com/entra/workload-id/workload-identities-overview)
- [Azure RBAC](https://learn.microsoft.com/azure/role-based-access-control/overview)
- [Monitor Azure Blob Storage](https://learn.microsoft.com/azure/storage/blobs/monitor-blob-storage)
- [Prevent Shared Key authorization](https://learn.microsoft.com/azure/storage/common/shared-key-authorization-prevent)
- [AWS CloudTrail](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html)
- [Google Cloud Audit Logs](https://cloud.google.com/logging/docs/audit)

## Notas para el SOC
- Azure Activity Log registra operaciones de control plane, no lecturas.
- StorageBlobLogs requiere diagnostic settings en cada storage account.
- Para egress, complementa con VNet flow logs / NSG flow logs o telemetría del proxy.

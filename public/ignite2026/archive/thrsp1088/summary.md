## Short Summary

In this Microsoft Ignite 2026 session, Dwayne Lessner from Nutanix demonstrates how Nutanix Cloud Clusters (NC2) on Azure provides a practical, efficient path to hybrid cloud disaster recovery. The session walks through preparing workloads, setting up stretched Layer 2 networking with Flow virtual networking, and executing a seamless planned failover between on-premises and Azure environments using familiar Nutanix tools. It also introduces Multi-cloud Snapshot Technology (MST) for cost-effective recovery directly from Azure Blob storage.

## Key Takeaways

- Nutanix Cloud Clusters (NC2) on Azure runs the Nutanix software stack on native bare-metal Azure infrastructure within the customer's own account, offering built-in security compliance via automated security STIGs.
- Multi-cloud Snapshot Technology (MST) enables organizations to store Nutanix snapshots in Azure Blob storage and perform an instant restore by loading only 15–20% of the active VM onto fast NVMe all-flash storage while streaming remaining reads from Blob storage.
- Flow virtual networking supports stretched Layer 2 services using VXLAN tunnels and VTAP endpoints (local and cloud) so that workloads can maintain their original IP addresses during failover.
- Network deployment requires two native Azure VNets (one for bare-metal, one for management with delegated subnets) and up to four Flow Gateway virtual machines supporting up to 64 Gbps of north/southbound traffic.
- Prism Central connects availability zones across environments to automatically sync protection policies, recovery plans, and security policies, supporting space-saving step schedules (e.g., 24 hourly, 7 daily, 1 weekly).
- Recovery plans support up to 20 customizable stages, including timer delays, custom scripts, and network mapping, enabling automated and orderly multi-tier application recovery.
- Demonstrated a planned failover workflow that gracefully shuts down source virtual machines, takes a final synchronization snapshot, and boots the workloads in Azure while preserving static IP addresses (.200 and .201) via HP IPAM.

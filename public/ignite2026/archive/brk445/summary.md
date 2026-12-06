## Short Summary

Session BRK445 at Microsoft Ignite 2026 explores how organizations can transition from reactive recovery to proactive resilience across compute, storage, networking, and applications on Azure. The speakers addressed shared responsibility models, lessons learned from past outages, and demonstrated powerful new innovations including zone resilience for Azure VMs, Azure Multicloud Interconnect, and the Azure Infrastructure Resiliency Manager. These tools and best practices empower teams to architect fault-tolerant systems, automate recovery plans, and validate resiliency postures with confidence.

## Key Takeaways

- Azure Multicloud Interconnect: Announced general availability with AWS and public preview with GCP (along with Lumen last-mile interconnect), providing resilient-by-default cloud-to-cloud connectivity using a quad model with ECMP routing and MacSec security.
- Zone Resilience for Azure VMs (Public Preview): Enables failing over stateful virtual machines (such as database VMs) to a healthy availability zone during an outage while retaining the exact VM configuration, IP address, ARM resource ID, and zone-redundant storage disks without manual post-failover steps.
- Azure Infrastructure Resiliency Manager & Resiliency Agent: Powered by Azure Copilot, this unified management experience allows users to upload architecture diagrams to generate zone-resilient Bicep/ARM templates, group resources into applications, set RPO/RTO goals, and assess resiliency gaps.
- Azure Site Recovery (ASR) Regional Resiliency Experience: Expands ASR from a traditional VM recovery engine into an application-level recovery engine (gated preview) that supports RTO/RPO target setting, dependency orchestration, and downloadable compliance drill reports.
- Storage Mover Cross-Regional Replication for Azure Files: Introduces managed cross-region SMB file share copy capabilities—ideal for workloads like Azure Virtual Desktop (AVD)—automating scheduled data replication and job state management.
- Integrated Chaos Studio Fault Injection & Drills: Infrastructure Resiliency Manager integrates with Azure Chaos Studio and Azure Monitor health models to simulate faults (zonal outages, CPU/memory pressure, network failures) and execute non-impacting test failovers for compliance and auditing.

## Short Summary

Microsoft Ignite 2026 session BRK453 explores how Azure Storage acts as an intelligent data platform and memory foundation for AI agents, cloud-native applications, and mission-critical enterprise workloads operating at massive scale (1.5 billion transactions per second across 700 trillion objects). The presenters and guest speaker David Meyer from Databricks announced major advancements across block, file, and object storage—including next-gen Elastic SAN, Azure Files scale performance, Blob Storage Turbo Tier, and Blob over RDMA. Demonstrations highlighted rapid multi-disk restore point recoveries and high-throughput parallel seismic processing workflows.

## Key Takeaways

- Azure Files Scale Performance (SSD preview) delivers up to 1 petabyte of capacity, 1 million IOPS, and 20 GB/s of throughput per share—achieving 4x capacity and 10x IOPS improvements for HPC and AI inference workloads.
- Next-Gen Azure Elastic SAN introduces business-critical and general-purpose tiers supporting up to 4 million IOPS and 160 GB/s aggregate throughput, featuring thin provisioning that allows logical volumes to grow up to 5x to reduce upfront physical capacity provisioning by 80%.
- Azure Blob Storage Turbo Tier and Photon enable high-throughput hot writes on SSDs with automatic lifecycle management to cold storage within a single namespace, while Photon uses Apache Arrow for accelerated listing of millions of blobs per second.
- Blob over RDMA offloads the CPU from the critical path, enabling direct GPU-to-blob memory access via RDMA with 88% lower latency.
- Azure Databricks and Unity Catalog power extreme-scale analytics on ADLS (handling over 1 trillion requests and 50 petabytes written daily), introducing LakeBase—the first branchable Postgres database allowing instant, zero-cost production cloning and checkpoint restores directly on ADLS.
- New disk resiliency features include immutable snapshot retention policies, multi-disk crash-consistent snapshots for coordinated databases (like SQL and Epic), and generally available instant access via VM restore points.
- Migration tooling like Azure Catalyst (for NAS sizing), Azure Storage Mover (agentless multi-cloud and on-prem migration), and ANF Migration Assist simplify onboarding enterprise storage to Azure at no extra tooling cost.

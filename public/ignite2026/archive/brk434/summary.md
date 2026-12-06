## Short Summary

Microsoft Ignite 2026 session BRK434 explores how Azure Storage scales to meet the massive performance, resiliency, and security demands of modern AI workloads, spanning training, fine-tuning, inference, and agentic systems. The speakers announced major storage innovations including Managed Lustre scaling enhancements, Turbo Tier for unified SSD/HDD object storage, Blob over RDMA in partnership with NVIDIA, and Distributed Access Accelerator for Cloud Storage (DAX). Demonstrations highlighted how these features achieve multi-million IOPS and massive read throughput while cutting costs and client CPU overhead.

## Key Takeaways

- Managed Lustre achieved a 4x to 5x increase in capacity and throughput scale, powering large-scale foundation model training including NVIDIA DGX Cloud on Azure, and ranking first in public cloud parallel file system MLPerf benchmarks.
- Turbo Tier integrates SSD performance directly into standard Azure Blob Storage accounts with Smart Placement to automatically manage data tiers, eliminating variable transaction billing and lowering storage costs by up to 74% compared to all-flash setups.
- In partnership with NVIDIA, Azure introduced Blob over RDMA acceleration using client and server libraries (cuObject), delivering up to 6x faster data transfers, 88% lower latency, and 95% lower client CPU overhead.
- Distributed Access Accelerator for Cloud Storage (DAX) creates a shared NVMe cache across inference worker nodes, enabling workers to reuse cached context and model weights without repeatedly fetching data from remote storage.
- Azure Blob Storage integrates with LangChain via Azure Container App sandboxes to act as a persistent file system for AI agents, supporting versioning, scoped access tokens, and session-based authentication.
- Azure Storage Discovery now operates at exabyte scale with capacity details bucketed by last access time, while Storage Actions introduces safe 'mock runs' for previewing automation rules before execution.

## Short Summary

Microsoft Ignite 2026 session BRK389 explores how GitHub Copilot on Windows combines local and cloud AI to optimize coding workflows across three hybrid tiers: client devices, clustered PCs, and enterprise token factories. Presenters demonstrated offloading tasks to local models like MAI Code 1.1 Flash on Surface Ultra laptops with NVIDIA RTX Spark architecture, clustering PCs via USB4 RDMA, and managing shared enterprise inference using Microsoft Foundry and Agent 365.

## Key Takeaways

- Surface Ultra laptops feature NVIDIA RTX Spark architecture with 128 GB of shared CPU/GPU memory, enabling local execution of large models like Microsoft's MAI Code 1.1 Flash (quantized from 138B parameters down to 57 GB).
- Copilot Fusion serves as an intelligent model router that scores task complexity and dynamically routes workloads between local models, cloud frontier models, and orchestration patterns like cascading and critiquing.
- USB4 RDMA PC Clustering (developer preview) connects 2 to 4 capable PCs (such as AMD Ryzen AI Max or Intel Core Ultra Series 3) using standard USB4 cables to share a unified GPU memory pool without requiring dedicated RDMA hardware.
- The DGX Station for Windows combines 748 GB of coherent memory, a Blackwell 300 GPU, and 72 Grace cores to run models exceeding a trillion parameters and serve dozens of concurrent developer instances.
- Agent 365 and Microsoft Execution Containers (MXC) provide enterprise-grade governance by ascribing identity to agents and enforcing strict file access boundaries and air-gapped security.
- Enterprise customer Insight successfully deployed Surface Laptop Ultras to write unit tests and features locally for 45 minutes on battery, safeguarding client IP and eliminating cloud token costs for routine tasks.
- Microsoft Foundry built on Windows Server 2028 technology abstracts heterogeneous inference clusters and DGX stations behind a durable namespace, providing scalable on-premises token factories for distributed enterprises.

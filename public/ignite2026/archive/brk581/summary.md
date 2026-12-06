## Short Summary

Session BRK581 at Microsoft Ignite 2026 explores how Azure's connected infrastructure—unifying compute, data, networking, and trust—powers agentic enterprise workloads. Using Mercedes Formula One race simulations as a live case study, presenters demonstrated how scalable AI supercomputers, specialized silicon, and high-throughput storage enable enterprises to turn real-time data into mission-critical decisions. Key announcements included Cobalt 200 processors, Azure Boost hardware acceleration, confidential AI bare metal, and multi-pass reliable networking connections.

## Key Takeaways

- Mercedes F1 uses Azure SQL Server, Azure Batch, and HPC infrastructure to run up to 10 million race strategy simulations per weekend (75% live on Azure), demonstrating elastic compute scaling under strict budget caps.
- Microsoft highlighted Cobalt 200 processors optimized for AI agents and agent sandboxes, alongside AMD HD v2 VMs featuring up to 500 cores for heavy data pre-processing and orchestration.
- Azure Boost hardware cards ship in every production blade, offloading tasks to deliver over 20 million local SSD IOPS and 1 million connection attempts per second (CPS).
- Azure integrates Post-Quantum Cryptography (PQC) and hardware-integrated HSMs into every blade shipped today to protect secrets and guard against quantum computing threats.
- Confidential AI bare metal was introduced in partnership with NVIDIA on Vera Rubin 72, providing memory encryption to protect sensitive enterprise data and model weights.
- Multi-pass Reliable Connections (MRC) built on RoCE v2 enabled 42,000 GPUs to behave like a single computer with 92% per-NIC throughput, supported by cross-region RDMA (EC RDMA) for low-latency multi-region AI clusters.

## Short Summary

In Microsoft Ignite 2026 session INV643, Microsoft leaders Mark Russinovich and Pavan Davuluri showcased how Azure and Windows form a unified, end-to-end infrastructure for mission-critical AI systems from the cloud to the edge. The session featured major architectural announcements—such as Azure Catalyst for agent-driven application modernization, new core primitives like Agent Grid and Context Cache, and Microsoft Execution Containers (MXE) on Windows—demonstrating how organizations can operate AI securely, efficiently, and at scale. Real-world deployments from customers like Columbia, Adobe, Meta, and PwC highlighted how hybrid intelligence reduces costs, enhances security, and accelerates time-to-market.

## Key Takeaways

- Azure introduced core primitives including Agent Grid for network policy enforcement on agent sandboxes, Context Cache for storing inference caches in Azure storage, and enhanced Azure Container Instances (ACI) agent sandboxes delivering sub-half-second startup times.
- Azure Catalyst was announced to automate enterprise application modernization from discovery and dependency mapping to execution and validation using AI agents, reducing modernization timelines from months to days as demonstrated with Caldova Pharmaceutical and Columbia.
- Microsoft announced storage and infrastructure breakthroughs in Azure including 642 GB/s Lustre checkpoint performance, zero-CPU RDMA data transfer directly into GPU memory, and Azure integrated HSM supporting 25,000 signing operations per second.
- Microsoft Execution Containers (MXE) achieved general availability on Windows, providing secure, Intune-managed sandboxed environments for AI agents with runtime policy enforcement, utilized by default by OpenAI Codex and Meta's Muse code (running across 30,000+ devices).
- Windows Server 2028 entered public preview, bringing hardened security baselines, Trusted Launch VMs, unified management via Intune and Windows Autopatch alongside Azure Arc, and native support for AMD MI350P and NVIDIA DGX Station on GB300.
- Copilot with Windows Hybrid Intelligence introduces local context, local actions, and local models (such as MAI Code-Flash) via GitHub Copilot Fusion on Copilot+ PCs powered by NVIDIA RTX Spark and AMD Ryzen AI Max Series.
- Pavan Davuluri announced general availability of the Windows endpoint security platform (moving critical protections from kernel to user mode), Windows Baseline Protection, and Windows Administrative Protection to secure enterprise endpoints against agent-driven threats.

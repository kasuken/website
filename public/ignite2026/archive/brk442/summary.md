## Short Summary

Microsoft Ignite 2026 session BRK442 highlights how organizations can design and deploy sovereign AI workloads in on-premise, disconnected, or hybrid environments using Azure Local and Foundry Local. Presenters Andrew Zwirchis and Kashmeen demonstrated practical financial services scenarios for Woodgrove Bank, including model evaluation, agentic retrieval over local data sources, and custom agent orchestration. Major announcements featured the general availability of Foundry Local and GitHub Enterprise Local, the public preview of Foundry Local Agent Service and Guardrails, and upcoming support for NVIDIA HGX B300 Blackwell GPUs.

## Key Takeaways

- General Availability of Foundry Local: Brings a curated model catalog, inference engine, and VLM/ONNX runtimes to customer-controlled datacenters via Azure Local with full connected or disconnected capabilities.
- Foundry Local Agent Service (Public Preview): Empowers developers to build, host, and govern local prompt agents using Microsoft's agent framework, Model Context Protocol (MCP) tools, and OpenAI-compatible APIs.
- GitHub Enterprise Local (General Availability): Delivers self-hosted, secure, sovereign DevOps on Azure Local, keeping repositories, pipelines, and artifacts entirely within customer security boundaries.
- Hardware Scale with NVIDIA HGX B300 Blackwell GPUs: Azure Local announced upcoming support for NVIDIA HGX B300 GPUs to support large-scale AI inferencing for the most demanding enterprise models locally.
- Agentic Retrieval & Knowledge Bases (General Availability): Combines multi-step planning, hybrid search across index sources (SharePoint, NFS file shares) and live remote sources (via MCP), with verifiable citation logging.
- Woodgrove Bank Financial Services Demonstration: Showcased real-world deployment of specialized roles—such as a bank risk investigator and a teller assistant—grounded strictly on sensitive local data without cloud egress.
- Built-in Security & Responsible AI Guardrails: Integrates AMD confidential VMs (Intel in preview), attestation-gated key release, and Foundry Local Guardrails (public preview) to protect model IP and prevent hallucinations or prompt injections.

## Short Summary

In session LIVE101 at Microsoft Ignite 2026, Scott Guthrie and Jessica Hawk explore the infrastructure required to scale enterprise AI agents from silicon to data. They discuss how agentic workloads surge traffic on databases and APIs, and demonstrate new Azure innovations designed to handle performance, isolation, and legacy modernization. Key announcements include HorizonDB, ACI serverless isolation, Agent Sandbox, and Azure Catalyst for automated code modernization.

## Key Takeaways

- HorizonDB reached General Availability (GA) at Ignite, allowing databases to scale out across thousands of compute cores to handle heavy AI agent load surges without bottlenecks.
- Azure Container Instances (ACI) introduced a new serverless option offering sub-half-second boot times with full hypervisor-level isolation, tailored for short-lived agentic execution.
- Agentic security features include hypervisor boundaries, network gateways with token substitution (so agents never see real access tokens for external services like GitHub or databases), and session-specific Agent IDs.
- Azure Catalyst goes beyond static assessments by analyzing legacy pre-cloud codebases and automatically generating concrete pull requests, code changes, and test updates.
- Infrastructure capabilities like isolated runtimes, AKS AI Manager for Microsoft Foundry, and agent security primitives are automatically utilized by Microsoft 365, Copilot, and Azure Foundry services.
- Scott Guthrie emphasizes that enterprise AI success requires moving beyond experimentation into production and transforming core business processes to offset token costs.
- Leaders are advised to maintain a learner's mindset amidst rapid technological evolution while balancing continuous learning with steady, production-ready adoption.

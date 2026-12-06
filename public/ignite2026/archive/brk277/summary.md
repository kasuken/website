## Short Summary

Microsoft Ignite 2026 session BRK277 introduced version 2.0 of the Microsoft Copilot SDK (rebranded from GitHub Copilot SDK) and its new multi-tenant runtime. The presenters demonstrated how to mature agent architectures from simple shared processes to isolated containers, promotable environments, direct-drive separation of brain and hands, and parallel delegation models.

## Key Takeaways

- Microsoft Copilot SDK 2.0 (rebranded from GitHub Copilot SDK) provides a programmatic interface to the Copilot harness and runtime, supporting multi-tenancy and true portability across local, cloud, and air-gapped environments.
- The Copilot runtime was rewritten from TypeScript (Node) into Rust, delivering a 2x order of magnitude speedup in startup time (down to ~50ms), a 10-11x reduction in memory consumption, and significantly increased throughput.
- Supports hosting the runtime in process across six programming languages: TypeScript, Go, C#, Java, Python, and Rust.
- Introduced true multi-tenant support allowing agents to run in shared processes, isolated containers, promotable environments, direct-drive (brain-hand split), and delegation/parallel worker patterns.
- Inference portability allows developers to use GitHub Copilot inference, Azure AI Foundry inference, local models, or any standard third-party inference provider without platform lock-in.
- Distributed applications and local dev loops are managed and can be deployed to Azure (e.g., Azure Container Apps) using .NET Aspire via `aspire deploy`.
- Demonstrated open-source samples via `Manage Copilot SDK` on GitHub to help developers migrate between hosting environments and scale agent architectures dynamically.

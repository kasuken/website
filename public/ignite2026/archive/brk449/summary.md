## Short Summary

This Microsoft Ignite 2026 session explores how enterprises can rapidly migrate legacy Windows Server and .NET applications to Azure App Service without code rewrites using App Service Managed Instance and GitHub Copilot App Modernization tools. The presenters demonstrated innovative platform capabilities including AI middleware integration, public preview of geo-redundancy, post-quantum cryptography TLS support on Windows Server 2025 front ends, and secure egress controls. Real customer success stories, such as Planet DDS, highlighted how fully managed platforms eliminate operational infrastructure maintenance overhead and boost development velocity.

## Key Takeaways

- App Service Managed Instance: Now available on Premium V3 (Pv3) and Isolated V4 SKUs, allowing legacy Windows apps with COM components, MSIs, registry dependencies, and Windows services to migrate to PaaS without code changes using custom configuration scripts and Key Vault-backed registry adapters.
- Azure Catalyst & GitHub Copilot App Modernization: Agentic assessment tooling in Visual Studio and CLI (app cat analyze) that inspects server fleets and source code repositories to identify migration blockers and evaluate target platform readiness.
- AI Middleware & Hooks: Upcoming January feature enabling applications to hook into Azure AI / Foundry models via Azure Functions and a Kudu hooks.json file, adding capabilities like smart search and proxy chat without altering source code.
- Geo-Redundancy Public Preview: New capability allowing developers to add replica regions in a few clicks with automatic or last-known-good revision synchronization and Traffic Manager DNS routing.
- Post-Quantum Cryptography TLS Support: Global front ends upgraded to Windows Server 2025 supporting hybrid post-quantum TLS groups (such as X25519MLMKEM768) under TLS 1.3 to mitigate 'collect and decrypt later' threats.
- Project Pain (Egress Controls & Secret Virtualization): Technical preview feature that intercepts outgoing web app traffic and virtualizes secrets or managed identity tokens so untrusted AI agents cannot leak credentials.
- Platform Ecosystem Updates: Introduced App Service Builder for agentic app workflows, Pv4 plan start/stop capabilities for cost savings, native Grafana integration, markdown support for AI agents, and GA support for .NET 11, Python 3.5, and Node 26.

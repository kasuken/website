## Short Summary

Microsoft Ignite 2026 session BRK448 highlights how Azure Container Apps (ACA) Sandboxes solve the platform challenges of running AI agents in production by providing hardware-isolated, fast-starting micro VMs with enterprise-grade governance. The session featured live demonstrations of creating sandboxes via the Azure portal, CLI, and VS Code, managing custom disk images and snapshots, and utilizing secure egress proxies with automated secret injection. Industry speakers from News Research (Hermes Agent) and Cognite (Atlas AI) demonstrated how they successfully scale secure agent fleets and power complex industrial workflows on this infrastructure.

## Key Takeaways

- Azure Container Apps (ACA) Sandboxes provide hardware-isolated micro VMs offering kernel-level security, instant startup times, scale-to-zero economics, and zero idle compute costs for agentic workloads.
- Secure egress proxy features deny-by-default traffic policies, allow lists, and automatic credential/secret injection so agents can safely interact with external endpoints without storing secrets inside the sandbox.
- Native developer tooling support spans the Azure portal, ACA CLI, VS Code extension (with remote shell access), Bicep, Terraform, and Python/.NET SDKs.
- State management and customizability include custom disk images (converted OCI containers), snapshotting for pausing and resuming long-running tasks, and flexible storage options (managed data disks, blob storage, and upcoming database support).
- News Research's Hermes Agent—the #1 open agent on Open Router processing nearly 2 trillion tokens a day—uses ACA sandboxes to power its Hermes Cloud product across 20,000+ active instances with spend intelligence and continuous self-improvement loops.
- Cognite utilizes ACA sandboxes for its Atlas AI platform in heavy asset industries, enabling agents to securely execute code and interact with 100 trillion industrial data points to automate complex tasks like heat exchanger isolation planning from P&ID diagrams.
- Out-of-the-box integration with over 1,700 Logic Apps connectors and Azure Functions (such as Work IQ calendar connectors) enables agents to safely connect to third-party enterprise systems with optional on-behalf-of authentication.

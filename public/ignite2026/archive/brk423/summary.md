## Short Summary

This Microsoft Ignite 2026 session introduces Azure's new agentic application platform, created by expanding Azure App Service, Azure Container Apps, and Azure Functions to support secure, autonomous agent workflows at scale. The presenters demonstrated how building blocks like ACA sandboxes, AI Gateway, Durable Task Scheduler, and App Service Builder allow developers to isolate agent execution and connect safely to enterprise systems. KPMG also shared a major enterprise production example where 35,000 global tax professionals use private Azure Container Apps sandboxes to run AI co-workers securely.

## Key Takeaways

- Azure App Service, Azure Container Apps, and Azure Functions now form a unified agentic application platform offering secure isolation, event-driven scale, and built-in enterprise governance.
- Azure Container Apps (ACA) sandboxes provide hypervisor-isolated micro-VMs with sub-second cold starts, zero idle cost, secretless design, and brokered egress proxies to prevent data exfiltration.
- AI Gateway achieved General Availability (GA), offering unified management for models, agents, and tools, complete with AI-specific security policies (PII and fault-injection rejection), model routing, token visibility, and Foundry integration.
- App Service Builder was announced as a new hosting option optimized for human-agent collaboration on building, deploying, and managing GenAI applications using canvases and opinionated building blocks.
- Azure Functions Hosted Skills allow developers to define agent capabilities in Markdown and English, while the Durable Task Scheduler persists workflow state and handles long-term asynchronous transactions across ephemeral compute.
- KPMG successfully deployed 'Digital Gateway powered by Claude' on Azure Container Apps in production, enabling 35,000 global tax professionals to run up to 7,000 concurrent private sandboxes for automated tax workflows.
- Architectural separation of the LLM 'brain' from execution 'hands' ensures that untrusted tools and code run within sandboxes without direct access to sensitive credentials or unauthorized network paths.

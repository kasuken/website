## Short Summary

In session THR1008 at Microsoft Ignite 2026, Babur (CTO and co-founder of Datox) demonstrates how to build enterprise-grade AI agents for complex regulatory and financial workflows using Microsoft Foundry and Azure. The presentation highlights a unique code-driven extraction approach where agents generate and execute code on the fly rather than sending raw sensitive data to LLMs. Practical live demonstrations feature an Azure incident triage agent running on Azure Kubernetes Service (AKS) and an automated financial risk assessment platform generating dynamic Power BI dashboards.

## Key Takeaways

- Datox's enterprise reference architecture splits functionality into a control plane, execution plane, AI gateway, enterprise data layer, and comprehensive security guardrails.
- The unique code-driven extraction approach avoids RAG by having agents generate code (Python/SQL) from schema metadata and execute it within an isolated sandbox runtime for ~100% accuracy and deterministic validation.
- Open-source and cloud technologies power the solution stack: OpenCode for code generation and skills, Light LLM for the AI gateway, Temporal for durable workflows, and Microsoft Foundry alongside Azure (including Azure Container Apps and AKS running over 50,000 agents).
- Security is enforced via Microsoft Entra ID for agent identity, least-privilege read-only permissions, strict execution resource limits (CPU, filesystem, network), human approval checkpoints, and built-in model guardrails for GDPR and content compliance.
- Three live demos showcased an Azure Kubernetes Service-based observability/triage agent, a financial risk credit report extractor handling complex Excel/CSV files, and AI gateway policy management.
- Five core production principles were established: centralize AI control and budgeting, provide auditable evidence (such as confidence scores) for every AI action, process data via dynamic code generation, enforce strict tenant isolation with least-privilege access, and deterministically validate all agent outputs.

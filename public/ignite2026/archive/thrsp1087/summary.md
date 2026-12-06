## Short Summary

In session THRSP1087, leaders from onsemi, Microsoft, and LTM detailed how onsemi evolved from basic individual AI productivity tools to an enterprise-grade AI platform. They demonstrated an AI-driven software factory that streamlines development from ideation through PRDs, automated Terraform provisioning on AKS, Entra ID single sign-on, and secure Snowflake integrations using a governed agentic framework.

## Key Takeaways

- onsemi addressed four core enterprise AI bottlenecks: fragmented data/silos, ungoverned access, one-off builds without central registries, and productivity silos where local apps lack secure data and deployment paths.
- The platform's data pillar relies on Snowflake for analytics with a robust semantic layer/ontology, alongside Microsoft Purview for sensitivity labeling, lineage, and data ownership.
- Governed access and security are enforced via Entra ID managed identities, Agent 365 control plane, Langsmith for full interaction traceability, and Palo Alto Prisma for content filtering.
- The agentic AI layer spans low-code (Microsoft Copilot Studio, Agent Builder) and pro-code (GitHub Copilot harness, Azure OpenAI, LangGraph on EKS) frameworks.
- Reusable capabilities are centralized using Microsoft APIM as an AI gateway and a custom developer portal cataloging MCP servers, APIs (Oracle Fusion, Blue Yonder, SharePoint), and golden templates.
- The custom AI-led SDLC software factory guides users through idea briefs, PRD generation, architectural mapping, and automated SecOps scanning (CodeQL SAST, secret checks) before deploying via Terraform on AKS.
- LTM's enterprise AI offering structures capabilities across user experiences, core system integration (SAP, Oracle), AI-led SDLC, models/compute, and governance/trust, supported by initiatives like AI 1000 and FinOps tokenomics.

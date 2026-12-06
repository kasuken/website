## Short Summary

In Microsoft Ignite 2026 session THR1004, speaker Dux Raymond Sy presents an enterprise AI governance playbook focused on agent release management to scale AI agents without chaos. The session outlines a practical six-step framework (Identify, Describe, Configure, Test, Promote, and Control/Hold) utilizing Microsoft tools such as Microsoft Copilot, Copilot Studio, Microsoft Purview, Agent 365, Power Platform, and Azure AI Foundry. It demonstrates how organizations like State Farm and Heineken apply risk reviews, release records, least-privilege identities, and rigorous testing against valid and invalid requests to govern transactional and consequential agents.

## Key Takeaways

- Introduced a practical six-step release management framework for AI agents: Identify, Describe, Configure, Test, Promote, and Decision (Approve, Hold, or Contain).
- Categorized agents into three operational tiers based on risk: Assisted (no harm/informational), Transactional (can read, create, and change), and Consequential (moves money, changes health records, or accesses financial data).
- Highlighted enterprise customer examples: State Farm cleared 41 agents into production against 3,000 agent identities, Heineken manages 8,000+ environments using managed environments and pipelines, and Adco runs hundreds of enterprise agents.
- Demonstrated how Microsoft Copilot Studio and Power Platform Admin Center are used to manage agent registries, apply environment policies, scope tenant access, and restrict agent capabilities.
- Leveraged Microsoft Purview and SharePoint Advanced Management for data security, sensitivity labels, DLP policies, and tracing agent activities during investigations.
- Utilized Azure AI Foundry for advanced tracing and evaluation capabilities when building and testing agents.
- Emphasized structured testing methodologies using release records, testing against valid requests, out-of-scope negative prompts (e.g., attempting unauthorized approvals or payments), and checking audit trails for forbidden error codes.

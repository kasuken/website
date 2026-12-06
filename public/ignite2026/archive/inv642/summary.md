## Short Summary

In session INV642 of Microsoft Ignite 2026, Charles Lamanna and Hayete Gallot explored how Agent 365 and Microsoft Perception provide comprehensive observability, management, governance, and security across the entire AI and agent stack. The session demonstrated live multi-agent workflows, cost management and FinOps tools, automated vulnerability scanning with MDASH, and dynamic runtime containerization for agents. Industry leaders from KPMG, Royal Philips, and the Bank of England also shared real-world deployment experiences.

## Key Takeaways

- Agent 365 introduces a single registry and system of record (akin to 'ERP for your agents') to discover, manage, and govern AI assets, plugins, and multi-tenant Entra environments across both Microsoft and third-party platforms like Databricks, Salesforce, AWS Bedrock, and GCP Vertex.
- The new Agent 365 Action Center consolidates usage, security, policy, and permissions into a single view within the Microsoft 365 Admin Center, featuring built-in automation to clean up orphaned agents and manage inactive assets.
- Agent 365 Business Analytics provides granular cost tracking, forecasting, usage maps, and chargeback capabilities via Azure cost centers, supporting user tiers from Standard to Pioneer (as deployed by Royal Philips for nearly 50,000 users).
- Microsoft Perception achieved General Availability (GA) during Ignite, introducing multi-model orchestration (utilizing OpenAI Mix, MAI-Cyber 1, and MAI-Cyber 2) to coordinate specialized red, blue, and green AI agents for automated threat hunting, vulnerability testing, and posture hardening.
- MDASH, Microsoft's AI vulnerability scanner defaulting to MAI-Cyber 1 and MAI-Cyber 2, scans large repositories and maps code findings against enterprise exposure graphs, helping security teams compress thousands of alerts into verified exploits and generate automated GitHub pull request fixes.
- Microsoft Access Orchestrator and Microsoft Execution Containers (MXC) provide runtime containment, isolated identities for agents, and least-privilege dynamic permissions to secure agentic insiders and prevent data exfiltration.
- Real-world deployments—such as KPMG utilizing the Microsoft Phishing Triage Agent to save 260 hours monthly, and the Bank of England leveraging frontier security tools—illustrate how organizations are successfully scaling AI innovation while maintaining strict governance.

## Short Summary

This Microsoft Ignite 2026 session explores how administrators can discover, monitor, and govern user-created SharePoint and Microsoft 365 agents using SharePoint Advanced Management (SAM), Microsoft Agent 365, and third-party solutions like Syskit Point. Presenters Vlad Catrinescu and Danijel Cizek demonstrate out-of-the-box admin center reports for tracking agent creation volume and knowledge source access, alongside advanced control planes and governance workflows. The session highlights how IT can maintain security and oversight without stifling user productivity in an agentic AI environment.

## Key Takeaways

- Default Agent Creation & Limits: Any site member with edit permissions can create a SharePoint retrieval-based agent in a few clicks without an approval process (approval workflows were removed in June 2026), with a limit of one main agent per site.
- SharePoint Advanced Management (SAM) Agent Insights: Included when at least one user has a Copilot license, SAM offers 'agents in SharePoint' reports to track creation volume and 'agent access' reports to monitor which SharePoint and OneDrive sites agents interact with as knowledge sources.
- Active Data Collection Maintenance: SAM's agent data collection pauses if reports go unchecked for a few months, requiring admins to maintain active monthly oversight rather than setting it up once.
- Microsoft Agent 365 Control Plane: Available with M365 E7 (or as an E5 add-on), Agent 365 serves as a central control plane providing an agent map, granular visibility into agent instructions and data sources, session activity, and the ability to block agents from Copilot Chat.
- Syskit Point Integration & Orphan Management: Syskit Point unifies agent governance with standard M365 sharing and access reviews, automatically surfacing orphaned agents (whose owners left the company), agents grounded in sensitive-labeled content, and external Entra apps like ChatGPT or Claude.

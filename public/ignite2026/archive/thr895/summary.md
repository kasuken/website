## Short Summary

Microsoft Ignite 2026 session THR895 highlights how AI-driven FinOps capabilities in Azure bring cloud cost intelligence directly into developer IDEs and operations workflows. Speakers Demi Ajayi and Mark Uveda demonstrated how tools like ARM MCP, Azure Copilot, GitHub Copilot, and Azure SRE Agent empower teams to plan, control, and optimize cloud spend across the entire lifecycle. Live demonstrations showcased proactive cost estimation before deployment, automated root-cause analysis for cost spikes, natural language reporting, and AI-powered right-sizing and resource cleanup.

## Key Takeaways

- **ARM MCP (Azure Resource Manager Model Context Protocol)** connects AI agents—such as GitHub Copilot, Claude Codex, Azure Copilot, and Azure SRE Agent—directly to the Azure control plane and cost APIs, providing built-in cost tools and 5 integrated cost skills.
- **IDE Cost Estimation**: Demonstrated via Trey Corporation developer Alex, who used GitHub Copilot with ARM MCP to estimate node pool pricing (~$2,000/month for standard DDS V5 nodes) directly in his workflow before deploying code.
- **Azure Portal Cost Analysis Integration**: Introduced three new Azure Copilot entry points in the Cost Analysis blade ('show cost', 'explain cost changes', and 'recommend ways to lower costs') allowing FinOps user Maya to instantly investigate cost spikes caused by capacity scale-ups.
- **Azure SRE Agent & Microsoft Teams Automation**: Enables operations teams to build live FinOps reports and configure scheduled weekly cost report tasks using natural language, automatically pushing updates to Microsoft Teams without IT helpdesk support.
- **Optimization Agent Right-Sizing**: Helps operations teams analyze top cost drivers (such as virtual machines running at only 18% peak usage), evaluate recommendation alternatives under custom constraints (like Intel SKUs such as E2S v3), and generate safe execution commands.
- **Azure Advisor AI Cost Optimization Skills**: Empowers service owners to identify $21K in savings from unused resources, triage safety checks (separating unutilized disks from active ones), automatically create Jira work items with full context, and measure actual realized savings (e.g., $450 saved from unused disks).

## Short Summary

Session BRK237 at Microsoft Ignite 2026 explores how Microsoft’s unified plugin ecosystem brings skills, connectors, Model Context Protocol (MCP) servers, and agents into a single shared lifecycle from building to governing and publishing. Speakers Garry Trinder and Sébastien Levert demonstrated a real-world scenario featuring Adobe's plugin that connects OneDrive to Adobe Creative Cloud, as well as the new Work IQ Developer Tools (WIQD) for agentic plugin authoring, evaluation, and CI/CD deployment. The session highlights how organizations and partners can build once and distribute securely across Microsoft Copilot experiences via the Microsoft Plugin Registry and M365 Admin Center.

## Key Takeaways

- Adobe showcased a partner plugin integrating Microsoft 365 (OneDrive) with Adobe Creative Cloud via MCP servers and skills to automatically fix photos and generate Firefly boards.
- Microsoft Copilot plugins are packaged as Microsoft 365 apps (`manifest.json`) that bundle agent connectors/MCP tools, agent skills, and Copilot agents into a single distribution package.
- Introduced Work IQ Developer Tools (WIQD), a new agentic development toolset and CLI (`aka.ms/wiqd`) enabling pro developers to build, test, and refine plugins inside coding agents like GitHub Copilot.
- The WIQD suite includes an AI-powered evaluation framework (evals) that tests skill execution and tool calls, raising pass rates and aligning plugins with desired behaviors before release.
- Plugins support continuous improvement loops by ingesting end-user feedback (such as thumbs-up/down ratings and verbatims via the Insights Agent) to generate new evaluation sets and feature updates.
- Deployment and governance are managed centrally through the Microsoft Plugin Registry and M365 Admin Center, allowing IT administrators to review, approve, and target plugins to specific groups or the entire organization.
- Software partners can publish plugins publicly through Partner Center, while future roadmaps include native support for the agent plugin standard and extended evaluation support in Copilot Cowork.

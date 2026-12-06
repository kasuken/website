## Short Summary

This Microsoft Ignite 2026 session demonstrates how Replit and Microsoft Fabric integrate via the Rayfin SDK to empower domain experts to build and deploy enterprise-grade AI applications using natural language. The presentation showcases using Replit's AI agent to create a React dashboard connected to a Fabric semantic model, adding project-scoped SQL databases for CRUD operations, and publishing directly to a governed Microsoft Fabric workspace. By bridging Replit's natural language development environment with Microsoft's security and governance controls, organizations can accelerate software delivery while maintaining strict compliance.

## Key Takeaways

- **Rayfin SDK & CLI Bridge**: The Rayfin SDK and CLI connect Replit and Microsoft Fabric, abstracting infrastructure provisioning, workspace creation, and semantic model interactions to enable seamless deployment into Fabric.
- **Natural Language Creation with Replit Agent**: Replit enables non-technical domain experts and business users to turn natural language prompts and requirements into fully functioning enterprise-grade software.
- **Direct Integration with Fabric Semantic Models**: Applications connect directly to existing semantic models via URLs, automatically reading schemas and generating DAX queries while strictly honoring Azure and Fabric governance and view/build permissions.
- **Project-Scoped SQL Databases for CRUD Operations**: While semantic models remain read-only to protect core enterprise data, apps can spin up a project-scoped Microsoft SQL database deployed to the same Fabric workspace to support full CRUD functionality and state preservation (such as adding store notes).
- **Automated Security Checks and Governance**: Publishing triggers automated security scans to detect plain text credentials and vulnerable React dependencies (with customizable blocking rules for critical or high vulnerabilities), while end-user access is managed securely through Entra ID groups in Fabric.
- **Collaborative Team Workspaces**: Teammates can collaborate in shared Replit workspaces by adding users directly or mapping Entra ID groups, iterating on applications together through natural language and visual feedback.

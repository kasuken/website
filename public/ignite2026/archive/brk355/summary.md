## Short Summary

Microsoft Ignite 2026 session BRK355 introduces "Rayfin" (and Fabric Apps), a platform that bridges the gap between fast AI-assisted prototyping and enterprise-grade deployment within Microsoft Fabric. The session demonstrated how non-developers and engineers can use coding agents, GitHub Copilot, and Power BI Desktop to build full-stack applications with local iteration and seamless Fabric deployment. It also highlighted real-world adoption by Craneware Group, showcasing how Rayfin enforces enterprise governance and security while reaching general availability.

## Key Takeaways

- Rayfin and Fabric Apps became generally available at Microsoft Ignite 2026, allowing users to build production-ready enterprise applications from natural language prompts.
- Rayfin integrates with multiple development tools and coding agents, including GitHub Copilot, Power BI Desktop for apps, Replit, and the open-source Fabricator project.
- Applications connect directly to Fabric semantic models using delegated authentication, automatically executing DAX queries and inheriting all underlying row-level security (RLS) and data lineage rules.
- Developers can define user data functions in `rayfin.yaml` that securely connect to Azure AI Foundry models and data tools while maintaining enterprise auth policies.
- Rayfin provides robust backend primitives including entity/policy decorators for databases, OneLake storage decorators for image/file attachments, and custom claims for granular role-based access control.
- IT administrators can govern Fabric apps via the OneLake catalog governance hub, featuring content security policies, anonymous access toggles, and the ability to block non-compliant apps.
- Craneware Group shared a real-world customer success story where Rayfin eliminated "gates and waits" between business analysts and software engineers, effectively doubling their engineering capacity for healthcare solutions.

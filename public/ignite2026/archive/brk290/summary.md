## Short Summary

Microsoft Ignite 2026 session BRK290 explores how GitHub Enterprise provides administrators with enterprise-grade controls to safely scale AI adoption without stifling developer innovation. Speakers Greg and Amritha demonstrated new features including global default policies, enterprise teams, Copilot Fusion model orchestration, and Git repository-backed 'managed settings' for config-as-code governance. The session also previewed upcoming agent telemetry reporting, automated policy recommendations, and integrations with Agent 365.

## Key Takeaways

- Global default policies allow administrators to automatically enable new generally available Copilot features and multi-lab models upon release, while open-weight models remain disabled by default.
- Enterprise teams enable organizations to define user groups once at the enterprise level and grant specific teams (such as platform engineers or AI pioneers) access to higher-powered models or custom plugin configurations.
- Copilot Fusion acts as an intelligent model orchestrator that automatically coordinates and selects the optimal model for a task, balancing cost, speed, and quality within enterprise model permissions.
- Managed settings utilize a Git repository and pull-request workflow (config-as-code) to govern client settings, default model selection, sandboxing rules, and allowed or denied MCP servers and plugins.
- Granular local and cloud sandboxing restrictions control what file system access and execution boundaries AI agents possess, with automatic client version enforcement blocking outdated clients.
- Upcoming observability features and agent session streaming connect GitHub Copilot telemetry to Agent 365 dashboards, paving the way for automated PR-based policy recommendations.

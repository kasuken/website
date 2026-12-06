## Short Summary

This Microsoft Ignite 2026 session (BRK340) presented a Zero Trust approach to securing AI runtime environments using Microsoft Defender and Agent 365. Speakers James Brasitz and Krishna Sunkhavelli discussed the unique challenges posed by autonomous AI agents and demonstrated how Microsoft Defender provides comprehensive asset discovery, unified risk scoring, and real-time threat protection. The session featured live demonstrations covering multi-platform inventory (including Copilot Studio, third-party clouds like Anthropic Claude, and local developer agents via Defender for Endpoint) and live blocking of indirect prompt injection attacks.

## Key Takeaways

- Unified Agent Inventory & Registry Sync: Agent 365 and Microsoft Defender establish a single source of truth for managed platforms (Copilot Studio, Microsoft Foundry), third-party cloud platforms (Amazon Bedrock, Anthropic Claude, Google Gemini, UiPath, Snowflake), and shadow/local AI agents.
- Dynamic Agent Risk Scoring: Defender computes a multi-dimensional composite risk score evaluating runtime risk (active alerts and prompt injection indicators), configuration exposure/drift, and blast radius (downstream resources, tools, and MCP servers).
- Attack Surface Graph & Least Privilege: The attack surface graph visualizes relationships between agents, users, devices, tools, and Model Context Protocol (MCP) servers, helping security teams identify over-provisioned tools and enforce Zero Trust least privilege.
- Local Agent & MCP Server Monitoring: Defender for Endpoint tracks over 30 types of local developer tools, CLI coding agents, and local/remote MCP servers (such as local file share MCP servers) running on employee endpoints.
- Real-Time Threat Protection for AI Workflows: Defender inspects prompts, files, and tool invocations at supported enforcement points to defend against key AI threats mapped to OWASP and MITRE: identity abuse, tool misuse, and direct/indirect (cross) prompt injection.
- Automated Attack Disruption & XDR Integration: Defender can automatically block malicious runtime actions—such as PDFs containing hidden Unicode or Morse code prompt injections—and correlate telemetry into unified Microsoft 365 Defender XDR incidents.
- Three-Phase Implementation Roadmap: Organizations can operationalize AI security through a structured rollout starting with license activation and endpoint onboarding, progressing to inventory discovery and permission right-sizing, and concluding with threat protection policies and SOC hunting playbooks.

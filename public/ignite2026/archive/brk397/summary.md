## Short Summary

Microsoft Ignite session BRK397 explores how Edge for Business has evolved into a secure, first-class enterprise endpoint for both human users and AI agents. Presenters Arunesh and Lindsay demonstrated advanced agentic capabilities like Cowork and Skills Recorder, productivity enhancements such as Remix and Interactive Brief, and robust enterprise security features including protected sessions, extension leak control, and shadow AI data protections.

## Key Takeaways

- Cowork integration: Available in the side pane, new tab page, and web, Cowork enables users to delegate everyday workflows (such as logging vacation days or managing overflowing inboxes) to AI agents with built-in guardrails and user approval prompts.
- Skills Recorder automation: Allows employees to record multi-step repetitive processes (like password resets across ticketing tools and Microsoft Entra) once, converting them into reusable skills that Cowork executes with fewer steps and lower token costs.
- Managed Agent Browsing: Third-party and custom agents (such as Claude) can operate inside a secure Edge for Business instance, assigning each agent session an Entra-agent identity tied to the user and fully visible in Entra logs and Agent 365.
- Shadow AI and Protected Sessions: Edge for Business provides on-the-fly shadow AI protections to block sensitive prompts (e.g., acquisition details) from leaving the browser on unapproved AI tools like DeepSeek, alongside Protected Sessions for Copilot when viewing labeled confidential content.
- Extension Safety and Leak Control: Combines independent dynamic risk assessments from Akamai and Spin.ai with Extension Leak Control to restrict risky extensions from reading sensitive content on DLP-protected pages.
- Redaction Leak Control & GSA: Features Redaction Leak Control to visually blur sensitive on-screen data in shared environments and integrates Entra Global Secure Access (GSA) for secure, VPN-free access to internal line-of-business apps on personal BYOD devices.
- Sentinel Integration & Cost Savings: Introduces a native Microsoft Sentinel connector preview for SOC event auditing, and enterprise migration to Edge for Business can yield an estimated $12.8 million in savings over three years.

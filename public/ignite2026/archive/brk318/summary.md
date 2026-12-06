## Short Summary

Microsoft Ignite 2026 session BRK318 introduces Microsoft Perception, a new agentic security system that generally available today and unifies specialized red, blue, and green AI agents to transform cyber defense. The session demonstrated how these collaborative agents autonomously handle tasks like overnight incident triage, web app penetration testing, detection gap closure, and threat intelligence analysis. By coordinating multi-agent workflows while keeping human experts in control, Perception helps security teams shift from reactive firefighting to continuous, proactive protection.

## Key Takeaways

- **General Availability and Core Architecture**: Project Perception reached General Availability (GA), providing a three-layer cyber stack consisting of foundational signals/sensors/actuators, a context layer, and an agent/model harness layer.
- **Cross-Platform SOC Automation**: Blue team agents automatically triage and investigate incoming security incidents across Microsoft Defender, Sentinel, and external platforms such as AWS, Okta, and Salesforce, identifying and closing detection gaps with custom detection authoring agents.
- **Web App Penetration Testing**: The new Public Preview Web App Pen Test agent simulates safe, outside-in attacks and correlates raw findings from code scanners like MDASH to reduce hundreds of potential vulnerabilities down to proven, exploitable production issues.
- **Developer Co-Remediation**: Risk reduction agents work alongside GitHub to automatically draft pull requests and code fixes, bridging the gap between security operations and software development teams.
- **Threat Intelligence Integration**: A dedicated threat intelligence agent (with new public preview support for external TI articles) translates threat reports—such as "Onyx Sleet"—into automated reconnaissance, vulnerability validation, and tailored detection rules.
- **Task-Optimized AI Models**: Perception evaluates candidate models against specific agent tasks to optimize quality, cost, and latency rather than relying on a single general model.
- **Governance and Customer Impact**: Preview customer Nationwide reduced threat intelligence analysis time from 4 weeks to 4 hours; all agents operate under least-privileged unique identities with strict human-in-the-loop approvals for sensitive actions like penetration testing and rule publishing.

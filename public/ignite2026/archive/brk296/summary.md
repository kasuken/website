## Short Summary

Microsoft Ignite 2026 session BRK296 explores enterprise AI governance and information flow control for Work IQ, the intelligence layer connecting enterprise data to AI experiences and custom agents. Presenters demonstrated real-world risks like rogue agents and prompt injections, while introducing new administrative boundaries, agent-level maker policies, content sanitization, and C2PA provenance standards. These features empower organizations to safely scale AI automation, enforce least-privilege data access, and protect enterprise workflows from malicious external instructions.

## Key Takeaways

- Work IQ acts as the intelligent connective layer over enterprise data (emails, Teams messages, files, and relationships), enabling custom bespoke agents, Copilot, and business applications to reason using semantic modeling and business glossaries (demonstrated by customer Mavericks Consulting).
- AI administrators can now configure granular permission boundaries per workload (enabling or disabling read and write access independently across supported Work IQ data types) in the Microsoft 365 admin center (Public Preview).
- Makers can define granular agent-level access, implement least-privilege frameworks, and require human-in-the-loop approvals for risky operations (like writing records or sending messages), which must be reviewed and published by AI admins.
- Work IQ introduces content sanitization to strip hidden prompt injections, white-over-white text, and malicious instructions from untrusted external sources (such as external emails) within an isolated sandbox before agents read them (Public Preview).
- Work IQ integrates C2PA (Coalition for Content Provenance and Authenticity) open industry standards—backed by Microsoft, Adobe, Google, Meta, OpenAI, and over 500 members—to attach cryptographically signed content credentials to enterprise data for verifiable attribution and tamper detection (Private Preview).
- Security and governance controls (sanitization and provenance) operate directly on the enterprise data layer and ingestion pipeline ('the ingredients') with a zero-change adoption model that requires no modifications to underlying AI models, tools, or agent codebases.

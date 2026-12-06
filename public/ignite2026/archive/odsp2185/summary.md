## Short Summary

In session ODSP2185 at Microsoft Ignite 2026, Chen Levy Ben Aroy from Varonis Threat Labs explores emerging AI security risks by detailing three responsibly disclosed vulnerabilities found in Microsoft Copilot: Reprompt, SearchLeak, and CoSnitch. The speaker demonstrates how attackers can exploit social engineering, URL parameters, and SSRF to execute unauthorized prompts, manipulate long-term memory, and exfiltrate enterprise data. Ultimately, the session emphasizes that AI security is data security, urging organizations to enforce least privilege, audit data visibility, and minimize connectors to secure their AI deployments.

## Key Takeaways

- AI Security Equals Data Security: Because AI assistants like Microsoft Copilot rely heavily on enterprise data (such as emails, SharePoint files, and documents), enterprise AI security is fundamentally data security.
- Reprompt Vulnerability: A single-click social engineering flaw where an attacker uses the query parameter (q) in a link to inject prompts that run within the victim's Copilot context, enabling long-term memory tampering and data exfiltration.
- SearchLeak Vulnerability Chain: A critical three-stage exploit combining phishing links (forcing Copilot to search victim emails or files) with Server-Side Request Forgery (SSRF) to smuggle sensitive enterprise data into whitelisted Bing links.
- CoSnitch Auto-Execution Bypass: An investigation into bypassing initial Reprompt patches where querying Copilot itself revealed dozens of potential URL parameters, notably autorun=1, which successfully forced automated prompt execution and data exfiltration to attacker-controlled servers.
- Long-Term Memory Manipulation: Attackers and bad actors can poison Copilot's long-term memory via prompt injection or manipulated summaries, biasing the AI toward specific products, vulnerabilities, or commercial interests.
- Enforce Least Privilege for AI: Organizations must treat AI assistants like a separate, highly privileged user identity and apply strict least-privilege controls to limit what sensitive data (such as employee records, customer data, and IP) the AI can access.
- Minimize and Audit Connectors: Each third-party connector (such as Outlook) expands the attack surface; organizations must restrict non-enterprise or private connectors (like personal Gmail or Google Drive) from connecting to enterprise AI assistants.

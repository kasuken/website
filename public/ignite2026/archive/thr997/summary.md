## Short Summary

In Microsoft Ignite 2026 session THR997, John Jarvis presents Windows 365 for Agents, a solution designed to automate legacy business applications lacking APIs by giving AI agents dedicated Cloud PCs. The session demonstrates an end-to-end workflow where an agent processes a customer call transcript, updates legacy systems (Apex CRM XP and Craven Finance), creates an invoice, and sends an email via Outlook with human approval gates. Jarvis highlights how this approach eliminates manual re-keying errors and administrative burnout while operating cost-effectively on modern language models.

## Key Takeaways

- Windows 365 for Agents provides stateless, pooled Cloud PCs assigned unique Entra Agent IDs and managed via Intune compliance policies, wiping clean after every task and billed by active hour rather than per user per month.
- Operational ownership is split between the automation team (managing agent instructions, model choice, run costs, and guardrails) and the EUC team (managing Cloud PC pools, provisioning policies, and legacy app deployment).
- Computer use capability enables AI agents to drive 15-year-old legacy desktop apps lacking APIs or single sign-on (such as Apex CRM XP and Craven Finance) through direct UI clicks like a human worker.
- Human-in-the-loop approval gates enforce strict safety by requiring explicit human confirmation before critical actions occur, such as approving budget updates or authorizing outgoing customer emails with invoices from a dedicated shared mailbox.
- Cost efficiency is demonstrated with a full multi-application run costing approximately 58 cents using the GPT-6.1 Sol model, with 92% savings driven by prompt caching.
- Development flexibility is supported via Copilot Studio for rapid low-code setup or Microsoft Foundry with the Agent 365 SDK for pro-code implementations offering deeper training options and advanced model selection.

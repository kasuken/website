## Short Summary

Presented by Anthropic at Microsoft Ignite 2026, session THRSP1158 explores how teams can leverage frontier Claude models (including the newly announced Fable 5.2) within Microsoft Foundry to take on complex, multi-step work. The session demonstrates how moving past conventional micro-tasking toward end-to-end delegation—backed by rigorous automated evaluations, context management, and effort controls—allows organizations to unlock ambitious backlog projects. Through real-world demonstrations like multi-vendor proposal analysis, it highlights best practices for maintaining quality, security, and cost control in enterprise environments.

## Key Takeaways

- Claude model family availability in Microsoft Foundry: Haiku (high volume/speed), Sonnet (balanced intelligence), Opus (long jobs/coding), and Fable 5.2 (newly announced for complex long-horizon work) are generally available through a single API in the Foundry catalog.
- Tight Azure ecosystem integration: Claude on Foundry integrates with Microsoft Entra ID security roles, global standard and US data zones, Azure Monitor for traces, and single Azure invoicing, trusted by enterprise customers like nuclear energy firm Everstar.
- Strict automated evaluation ("Setting the Bar"): Best practice involves creating strict automated graders and testing against 25-50 real edge cases before model selection to ensure accuracy against policy ground truth rather than surface-level formatting.
- Delegating whole jobs over micro-tasks: Overcoming "capability overhang" shifts teams from asking for minor bug fixes to delegating entire workflows, such as auditing 200k lines of code or evaluating multi-page vendor proposals end-to-end.
- Runtime controls for long horizons: Key features include Effort (controlling depth of thought and token spend), Context compaction (summarizing older history automatically), and Memory (app-controlled notes persisted across jobs).
- Prompt optimization and cost governance: Streamlining system prompts by removing redundant instructions (like literal "verify twice" phrases) yields an average 9% cost reduction, complemented by Azure Cost Management tracking and prompt caching.
- Robust execution controls and guardrails: Safety is maintained via strict scope limitations (restricting writes to notes folders), turn/token sandboxing, human approval gates for critical decisions, and Azure Monitor logging.

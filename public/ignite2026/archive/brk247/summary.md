## Short Summary

This Microsoft Ignite 2026 session (BRK247) explores how enterprises can optimize and control production AI token budgets using Microsoft Foundry. Speakers from Microsoft, Wolters Kluwer, and Inance demonstrated advanced cost management techniques, including automated evaluations, prompt prefix caching, model routing, and flexible execution tiers. Additionally, new budget control features were announced to enforce spending limits across projects, models, agents, and sessions.

## Key Takeaways

- Microsoft Foundry Fleet Management & Insights: Foundry provides centralized visibility across multi-subscription and multi-project estates, featuring automated insights that analyze expensive traces and propose concrete optimization fixes.
- Model Routing & Evaluation: Using automated evaluations within Foundry, teams can identify alternative models (such as routing from GPT-6 Sol to model routers) that maintain or improve accuracy while reducing costs by up to 90%.
- Prefix Caching Strategies: Maximizing prefix cache hit rates (achieving over 90% in enterprise solutions like Wolters Kluwer's FAB platform) serves as a massive cost lever by placing stable context and plans first.
- Workload and Offer Shape Tiering: Workloads can be distributed across different execution tiers—such as Standard, Priority, Provisioned Throughput Units (PTU), and cost-effective Flex (offering 50% savings for non-critical/background tasks)—to balance latency, throughput, and price.
- PTU and Standard Spillover Architecture: Implementing a reserved throughput base (e.g., a 70/30 split) with automated spillover to standard pay-per-token processing prevents throttling and tail-latency spikes during peak business hours.
- Context Engineering with Inance: Inance demonstrated how establishing an ontology layer (context engine) before model execution cuts token costs by 75% and, combined with routing and caching, achieves up to 38x better performance per token.
- Granular Budget Controls: Newly launched budget controls in Foundry allow administrators to enforce spending caps (in dollars or tokens) across projects, models, agents, or individual sessions with options to audit or completely block transactions.

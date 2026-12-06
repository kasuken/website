## Short Summary

In session BRKSP612 at Microsoft Ignite 2026, Fireworks AI addressed the enterprise challenge of exploding token consumption and rising AI costs through intelligent model routing. Highlighting real-world budget crises at companies like Uber and Coinbase, the speaker introduced and demonstrated Fireworks Nexus—the first personalized model ensemble router built on Microsoft Foundry. Nexus dynamically routes queries across open and closed-source models per turn, leveraging task-, cost-, and personalization-awareness to cut workflow costs by over 50% while preserving or beating frontier model quality.

## Key Takeaways

- Real-World Token Budget Crises: Uber utilized its entire annual AI coding budget by April 2026 due to explosive developer adoption, and Salesforce estimated spending $300 million annually on closed-source Anthropic models.
- Coinbase Cost-Reduction Strategy: Coinbase halved its AI spending by defaulting to open-source models (GLM and Kimi), raising cache hit rates from 5% to 60%, and surfacing daily usage costs to engineers.
- Fireworks Nexus Core Capabilities: Nexus acts as a personalized model ensemble router on Microsoft Foundry that is task-aware (evaluating model affinity and session history), cost-aware (accounting for cached vs. cold token pricing), and personalized (learning from user feedback and interaction signals, proving 33% more efficient than generic AI judges).
- Max Effort Performance: At "Max Effort," Nexus solved 89% of benchmark tasks—slightly outperforming single frontier models like Claude Opus 5.5—while remaining 17% more cost-efficient ($3.23 versus $3.91 per task).
- Balanced Effort Cost Savings: Using Nexus in "Balanced Effort" mode for everyday developer workflows enabled Fireworks engineers to cut session costs by 53% compared to using Claude Opus 5 exclusively ($7 versus $15 per session).
- Frictionless Developer Integration: Nexus provides a one-command CLI setup that integrates directly into existing developer tools (such as Claude Code, Codex CLI, ChatGPT, Cursor, and VS Code) without maintaining a proxy, while supporting enterprise budget caps and auditing.

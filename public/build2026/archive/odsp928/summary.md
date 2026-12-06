## Short Summary

Natan Yellin, CEO and co-founder of Robusta, explains why running AI SRE agents on every production alert is usually cost-prohibitive and how to bring costs down. He walks through the math for a Fortune 500 with about 1,000 alerts per day at roughly $2 per investigation, then covers optimizations such as cheaper models, context and runbooks, and especially LLM-native alert grouping. The conclusion is that with these optimizations an AI SRE can economically run on every alert.

## Key Takeaways

- **The Naive Math**: At about $2 per investigation and 1,000 alerts per day, the cost is roughly $730,000 per year (range about $180k to $1.8M), often more expensive than having humans triage alerts, which makes it a non-starter.
- **Cost Per Investigation**: Underlying vendor costs are about 50 cents for simple investigations up to $5 for complex ones, driven almost entirely by input tokens (logs, metrics, observability data) rather than output tokens; observability vendors charge markups such as around $25 per investigation, others $15 or $5.
- **Cheaper Models Help Less Than Expected**: The figures assume Opus 4.7; DeepSeek V4 is nearly three times cheaper per token but less accurate on complex issues, and cheaper models often pull wrong data first and use more tokens, so total savings shrink. Robusta uses almost exclusively Opus-family models.
- **Context and Runbooks**: Giving the agent environment context or letting it auto-learn memories and skills avoids rediscovering how to query tools and where data lives, cutting cost typically by 20 to 30%.
- **Grouping Duplicate Alerts**: The biggest saving comes from grouping, since most alerts in an outage (for example 500) share one cause; running per alert scales linearly.
- **LLM-Native Grouping**: Deterministic rules group too aggressively or not enough across differently named alerts and systems, so Robusta lets the LLM generate grouping rules, persist them for a period, and control the policy for what triggers re-investigation.
- **Cache Reuse**: With one context window per root cause, a still-hot context (Anthropic's five-minute cache) is far cheaper than starting clean; at low per-investigation cost the agent can run on every alert, escalate important low-priority-looking ones and enable predictive work before P1s.

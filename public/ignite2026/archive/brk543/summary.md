## Short Summary

In session BRK543 at Microsoft Ignite 2026, Mark Russinovich and Scott Hanselman explore how agentic AI and cheap code production are transforming software engineering, emphasizing that human judgment and oversight remain the ultimate bottlenecks. They demonstrate several experimental utilities built rapidly using Windows APIs—such as the Venn embedding decision model, SemanticStart, and GPU Taskman—alongside developer tools like Agent Session Insights (`/chronicle`) and the Agent Review UI. Finally, they address the hollowing out of early-in-career hiring and introduce Microsoft's formal Preceptor Program in partnership with Carnegie Mellon University to mentor junior engineers.

## Key Takeaways

- **Venn Embedding Decision Model (`venn-vdm`)**: Mark created a fast, low-cost "System 1" decision model running on top of existing vector embeddings rather than raw text, successfully playing Doom via reinforcement learning in a single weekend.
- **Rapid Windows Utility Demos**: Demonstrations included *Haptics Anywhere* (mapping screen activity to haptic waveforms), *SemanticStart* (an enriched local start menu integrating PE metadata and external sources), and *GPU Taskman* (tracking VRAM allocations for local LLM inference servers like Flint).
- **Agent Session Insights (`/chronicle`)**: A private, local tool and Copilot CLI/App feature that analyzes multi-agent coding sessions across Claude, Codex, and Copilot to track model mixes, wall-clock times, token costs, and key decision inflection points.
- **Agent Review UI**: A custom multiplexer interface designed to help developers overcome attention bottlenecks by summarizing architectural impacts, generating dependency graphs, and providing in-context AI explanations for agent-generated diffs.
- **The Junior Hiring Crisis & Industry Metrics**: Citing a Stanford economic study ("Canaries in the Coal Mine") and Anthropic's internal hiring shifts (junior ratios dropping from 1-in-3 to 1-in-10), they highlighted how AI disproportionately threatens early-in-career hiring pipelines.
- **Microsoft Preceptor Program & CMU Partnership**: To mentor junior engineers and build deep technical "taste," Microsoft launched a formal Preceptor Program (modeled on nursing and medicine) paired with Carnegie Mellon University to provide mentored training and master's degree shards funded by training budgets.

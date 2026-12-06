## Short Summary

Microsoft AI and GitHub Copilot teams shared their journey of building coding and agentic models from the ground up, highlighting the launch of MAI Code 2 (flagship) and MAI Code 2 Flash. The session demonstrated how co-designing model training, production agentic harnesses (such as VS Code, GitHub Copilot CLI, and SDKs), and RL-based adaptive reasoning directly drives improvements in developer productivity, code quality, and cost efficiency.

## Key Takeaways

- Microsoft AI launched MAI Code 2 (flagship model for enterprise everyday software development) and MAI Code 2 Flash (cost-efficient model for smaller routine tasks) at Ignite 2026.
- Training incorporates the production agentic harness from day one—embedding GitHub Copilot CLI, VS Code harness, and SDKs directly into the training environment via a bridge so the model learns how to call real production tools.
- Reinforcement learning (RL) uses thousands of real-world GitHub issues and synthesized/actual unit test rewards across hundreds of rollouts per instance to train agents on reasoning, action-taking, and user intent adherence.
- Adaptive reasoning and budget management use non-linear scaling (penalizing low reasoning levels for speed, while giving max-level models full thinking budgets) and intent analysis to optimize token consumption and latency.
- Model evaluation combines public academic benchmarks (DeepSuite 1.1, Terminal Bench 2.1, Sway Atlas) with private internal benchmarks and online A/B testing (measuring engagement, code survival rates, token efficiency, and time-to-first-token).
- Online A/B experiments via Copilot Fusion auto-routing run every few weeks; successful deployments demonstrated reduced median token consumption, doubled throughput, improved response latency, and higher code survival rates.
- Microsoft introduced an enterprise partnership/evolve program (with a signup QR code and MAI code GitHub repo) to collaborate with customers on domain-specific evals while keeping enterprise data strictly within tenant boundaries.

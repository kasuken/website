## Short Summary

Chris Lauren and Vijay Aski walk through how to move beyond prompt engineering and customize smaller open-source reasoning models using post-training techniques in Microsoft Foundry. Because production agents consume massive token volumes and require strict tool-call ordering and policy adherence, the speakers advocate an eval-first ("test-driven development") workflow paired with automated agent trace collection. Despite laptop/demo connectivity constraints that limited live execution, they illustrate converting production traces into datasets and running supervised fine-tuning (SFT) and reinforcement fine-tuning (RFT) with GRPO on managed Ray clusters.

## Key Takeaways

- **Eval-First Agent Development**: Developers should define evaluations upfront—specifying expected policies, quality bars, and tool-calling order—so models (frontier or small open-source) can be swapped and validated consistently before shipping.
- **Cost & Behavior Gap**: In a customer service retail agent example with four tools, an open-source Qwen 3 14B model runs at roughly one-tenth the cost of GPT-5.2, though un-tuned smaller models require post-training to avoid excessive follow-up questions and follow exact business workflows.
- **Trace-to-Dataset Pipeline**: Microsoft Foundry automatically captures agent session traces (model invocations, tool calls, order lookups, policy checks, and cost), allowing teams to select historical sessions and export them directly into training datasets.
- **SFT vs. RFT Post-Training**: Post-training combines distillation from traces, Supervised Fine-Tuning (SFT, teaching imitation of reference responses), and Reinforcement Fine-Tuning (RFT, scoring verifiable step-by-step trajectories with rewards between 0 and 1).
- **Custom RL on Managed Ray Clusters**: Foundry now lets developers bring custom training code (such as GRPO) and any open-source model/framework onto managed Ray clusters, complete with Entra ID (AAD)-authenticated Ray dashboards for monitoring CPU/GPU nodes and an RFT rollout/trajectory browser to inspect tool-call rewards.
- **Data Prep Reality**: Vijay notes that data preparation—combining custom data, agent traces, distilled frontier outputs, or synthetic data—accounts for up to 80% of the effort in post-training workflows.

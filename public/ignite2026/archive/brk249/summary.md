## Short Summary

Microsoft Ignite 2026 session BRK249 explores how Microsoft Foundry connects production traces, human annotations, evaluations, and automated optimization into a repeatable continuous improvement loop for AI agents. Presenters from Microsoft and NTT Data demonstrated how Foundry's new capabilities—such as Agent Insights, Agent Optimizer, trace annotations, and rubric-based evaluations—help developers and subject matter experts identify failures, test fixes, and scale reliable agents. Real-world examples from NTT Data, DocuSign, Heidi, and Mazda highlighted massive gains in task adherence, quality scores, and cost reductions.

## Key Takeaways

- Microsoft Foundry Improvement Loop: Combines tracing, human feedback annotations, automated insights, agent optimization, and continuous evaluation into a unified closed-loop workflow to iteratively improve agent performance and manage costs.
- Annotation on Traces & Rubric Evaluators: Enables subject matter experts to annotate live production traces in plain language to generate test cases, while custom rubric evaluators score quality and safety against specific business criteria.
- Agent Insights (Generally Available): Automatically detects, clusters, groups, and ranks recurring production failures, supporting both Foundry-hosted agents and external agents via OpenTelemetry traces in a single pane.
- Agent Optimizer (in Preview): Automatically tests prompt and skill modifications against evaluation data to recommend fixes, optimizing instructions, skill loading, model routing, and cost efficiency.
- NTT Data PMO Agent Case Study: Built a Project Management Office agent connecting Azure DevOps and Teams via Microsoft Foundry, improving quality scores from 8.6 to 83.3 and reducing estimated human effort by 60%.
- Diverse Enterprise Success Stories: DocuSign cut AI processing costs by 90% using fine-tuned models in Foundry, Heidi matched frontier model clinical quality at an 87% lower cost per note, and Mazda achieved 96% task adherence for defect analysis.
- Actionable Best Practices: Recommends starting with 'one agent, one problem,' establishing baseline expert ratings, turning on trace insights, running automated optimization trials, and maintaining continuous production evaluation.

## Short Summary

In Microsoft Ignite 2026 session `LIVE88`, Don Scott and host Amy Boyd discussed how Microsoft product marketing uses Microsoft Foundry to ensure AI systems continuously improve after launch. They demonstrated a hosted agent that grades and provides feedback on internal engineering blog drafts using an expert rubric, helping raise quality scores from 73 to 83 automatically. The session emphasized that continuous improvement relies on real production signals, human evaluations, trace annotations, and Agent Optimizer rather than static models alone.

## Key Takeaways

- Microsoft Foundry product marketing uses a hosted agent powered by models like Opus to grade blog drafts against an expert rubric before human review.
- The automated grading system evaluates criteria such as opening hooks, structure, scalability, clarity, and correct product naming (e.g., flagging incorrect terms like 'Azure AI Foundry').
- Engineers and product makers cannot publish blogs on the website until they hit a minimum score threshold, integrating guardrails directly into the workflow.
- The team continuously improves the system by having humans annotate historical blogs and submitting inline feedback (via the app or Copilot with an MCP server) when grades disagree.
- Feedback and rich examples are automatically encoded back into the prompt and rubric, creating a continuous improvement loop over time.
- The solution combines a wide selection of models with a custom harness, data grounding, MCP servers, skills, and business plugins rather than relying solely on a generic high-reasoning model.
- The Microsoft marketing team achieved a 5-to-1 ratio advantage by scaling review feedback, allowing drafts to improve from a starting score of 73 to 83 without marketer intervention.

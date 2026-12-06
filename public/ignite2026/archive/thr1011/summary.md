## Short Summary

In session THR1011 at Microsoft Ignite 2026, Microsoft Foundry MVP Ryan explores practical strategies for balancing quality, cost, and latency when selecting AI models for single and multi-agent systems. The session demonstrates manual model selection, automated model routing in Microsoft Foundry, and rule-based decision-making using Microsoft Decision 1.1 within the Microsoft Agent Framework. Additionally, it shares key experimental findings on model allocation hierarchies in multi-agent systems, highlighting why the manager agent requires a smarter model than sub-agents.

## Key Takeaways

- Three primary model selection strategies were presented: manual selection for limited scopes, automated selection via the Model Router in Microsoft Foundry, and custom rule-based selection using Microsoft Decision 1.1.
- The Microsoft Foundry Model Router allows developers to restrict routing to a custom subset of models (e.g., GPT-6 Luna, GPT-6 extra, and GPT-6.1 so) and configure routing preferences such as balanced, cost-first, or quality-first.
- While models like GPT-6 Luna are efficient and cost-effective for simple queries, advanced models like GPT-6.1 so deliver superior formatting (such as markdown tables and clear categorization) for complex tasks, though at a significantly higher cost (up to 20x).
- Microsoft Decision 1.1 supports three decision types: binary true/false, model choice mapping based on specific developer criteria, and value/magnitude evaluation.
- The Microsoft Agent Framework provides an open ecosystem enabling agents to connect with diverse LLM providers including Microsoft Foundry, OpenAI, Amazon, Google Gemini, and local models via Ollama.
- Multi-agent experiment findings demonstrated that a smart manager agent is essential; a capable manager will successfully prompt and retry sub-agents even if they use smaller models, whereas a weak manager fails to synthesize results regardless of sub-agent capability.
- Presenter Ryan (Microsoft Foundry MVP) announced availability for further discussions at the Hub across Microsoft Foundry and Agent 365.

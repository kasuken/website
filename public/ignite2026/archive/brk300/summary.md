## Short Summary

In Microsoft Ignite 2026 session BRK300, Matt (Foundry IQ PM) and Pamela Fox explore the evolution of agentic retrieval from hand-rolled DIY Python loops to managed services. They demonstrate how developers build custom retrieval loops using a fictional chocolate company, Coco Rinth, and contrast it with Foundry IQ's newly announced managed features. These new capabilities drastically reduce latency, token costs, and architectural complexity without sacrificing accuracy.

## Key Takeaways

- Microsoft Retriever One Announcement: Newly launched in public preview at Ignite 2026, Microsoft Retriever One is a task-specific, fine-tuned model built into Foundry IQ designed to evaluate search evidence and plan follow-up queries in under a second.
- Cost and Performance Efficiency: Priced at $0.10 per million input tokens with output tokens free, Microsoft Retriever One cuts token consumption by around 70% and achieves up to 14x faster multi-hop retrieval compared to manual loops.
- Auto-Retrieval Reasoning Effort: Foundry IQ introduces an ensemble escalation strategy that tries direct search first, escalates to Microsoft Retriever One, and only falls back to a heavy LLM (like GPT-5.5) for complex query planning, eliminating brittle upfront complexity routers.
- Coco Rinth Case Study: The session used a realistic enterprise scenario featuring Coco Rinth, a chocolate manufacturer with multilingual documents, PDFs, and charts, tackling simple facts, compound questions, and multi-hop scavenger hunts (e.g., estate weather delays).
- DIY Architecture Components: Hand-rolling agentic retrieval in Python requires combining hybrid search (BM25 keyword + multilingual vector search), reciprocal rank fusion (RRF), semantic re-ranking, LLM query planning, reflection loops, and routing models.
- MCP and Agent Integration: Foundry IQ knowledge bases integrate with agents via Model Context Protocol (MCP) tool calls and a new `agentic` query type, replacing complex custom loops with a single managed retrieve call.

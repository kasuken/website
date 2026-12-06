## Short Summary

Microsoft Ignite 2026 session BRK307 introduced new knowledge graph capabilities in Foundry IQ designed to help enterprise agents reason over complex relationships, themes, and structures across unstructured data. Speakers Matt and Louis demonstrated how Entity Graphs and Topic Graphs enable precise entity lookups and broad corpus navigation while significantly reducing token consumption and retrieval costs.

## Key Takeaways

- Entity Graphs in Foundry IQ provide typed, connected records (people, places, incidents, contracts) mapped via ontologies to handle precise multi-hop queries, counting, sets, and missing attribute lookups.
- Topic Graphs utilize a Leiden-inspired clustering algorithm to build a hierarchical "table of contents" and topic map, facilitating broad thematic queries, summarization, and ontology bootstrapping.
- The Microsoft-hosted agentic retriever provides a fully managed, scalable pipeline supporting 26 document types, authentication, and incremental updates without requiring a separate graph database.
- Flexible search options introduce diverse and balanced vector search modes with a configurable diversity factor to spread retrieval results across topics or combine vector similarity with thematic diversity.
- Benchmarks demonstrated substantial quality improvements on challenging queries and up to 64.3% token savings on multi-hop reasoning tasks compared to traditional RAG.
- The Foundry IQ Graph Plugin for coding agents enables developers to set up knowledge graphs, refine ontologies, and test queries using an interactive playground with side-by-side RAG comparisons.
- GPT-4o6 Luna was recommended as the optimal model choice for balancing extraction quality and operational cost in knowledge graph workflows.

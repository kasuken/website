## Short Summary

This session at Microsoft Ignite 2026 explores how to build an intelligent search pipeline for grounded AI using Cohere's suite of purpose-built search models—Parse, Embed, and Re-Rank—available on Microsoft Foundry. It demonstrates how these models efficiently extract text and visual elements, unify text and image vector spaces, and improve retrieval precision for complex multi-aspect queries.

## Key Takeaways

- Cohere Parse Model: Purpose-built for visual parsing and OCR, extracting text, logos, charts, and tables from complex documents (such as healthcare PDFs) into structured output at a lower Total Cost of Ownership (TCO) compared to larger LLMs, scoring competitively against Mistral OCR4.
- Cohere Embed Model (Unified Text & Multimodal): Natively supports both text and multimodal inputs (images and text) in a unified vector space, enabling advanced cross-modal retrieval for e-commerce (e.g., Nike product and attribute matching) and manufacturing (e.g., matching a technician's photo of a knob to an 800-page Boeing manual).
- Dual Embed Flavors (Fast & Pro): Offers a Pro version for high-quality data indexing and a Fast version for high-throughput, low-latency search retrieval within the same vector space.
- Configurable Embed Capabilities: Supports 100 languages, configurable vector dimensions, and compression, scoring competitively against strong model providers like Voyage and Gemini.
- Cohere Re-Rank Model: Integrates with existing search systems (such as Elastic, Pinecone, or Azure AI Search) to rescore retrieval results based on user queries, solving complex reasoning challenges like numeric range filtering (e.g., standing desks under 130 cm) and multi-aspect constraints (e.g., women's shoes under $80).
- Dual Re-Rank Flavors: Provides Fast and Pro versions for the Re-Rank model, scoring competitively against alternatives like Voyage and Qwen across various datasets.
- Microsoft Foundry Integration: All three Cohere models (Parse, Embed, and Re-Rank) are fully available on Microsoft Foundry as part of Cohere's partnership with Microsoft.

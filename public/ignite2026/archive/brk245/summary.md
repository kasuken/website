## Short Summary

At Microsoft Ignite 2026, Microsoft announced the unification of Azure Document Intelligence and Azure Content Understanding into a single product available in Microsoft Foundry. The session demonstrated how this unified knowledge extraction system transforms unstructured, multimodal documents into structured, grounded, and traceable data to power trusted enterprise AI agents. Featuring advanced parsing, natural language classification, custom labeling, and a new Agentic mode, the platform empowers complex automated workflows across industries.

## Key Takeaways

- Product Unification in Microsoft Foundry: Azure Document Intelligence and Azure Content Understanding are merging into a single product within Microsoft Foundry and its studio, offering unified read, layout, and pre-built analyzers across both technologies.
- Advanced Parsing & Redline Preservation: Upcoming parser enhancements preserve formatting like strikethrough, bold, hidden hierarchy, complex LaTeX formulas, nested tables, and borderless virtual rows in hybrid tables without mixing watermarks.
- Flexible Extraction Options & Agentic Mode: The platform provides four extraction approaches—pre-built analyzers, custom analyzers with natural language descriptions and sample labeling, and an advanced Agentic mode (preview) that uses reasoning loops with tools to inspect, calculate, validate, and trace complex multi-page documents.
- Optimized Pre-Built Performance: With advanced contextualization in preview, pre-built analyzers across 19 US tax form categories achieved a 99.3% average F1 score, 51% lower cost, and twice the speed compared to version 1.0.
- Legora Customer Success Example: Legal AI platform Legora utilizes Azure Content Understanding to parse messy, unstructured legal documents (containing strikeouts, signatures, and complex tables) so legal agents can perform citable, searchable reasoning across hundreds of thousands of files.
- New Developer CLI in AZD: A new Content Understanding CLI (in preview) is integrated into the Azure Developer CLI (azd) Foundry extension bundle, allowing developers and coding agents to analyze files and draft schemas using simple bash or PowerShell commands.
- Model Support & Flexible Pricing: The platform supports GPT-5 and GPT-6 model families alongside data zone and global processing. Its pricing separates proprietary parsing/classification platform fees from bring-your-own LLM choice for field extraction, balancing cost and flexibility.

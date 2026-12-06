## Short Summary

In this session, software engineer Guust Ysebie reframes document accessibility—specifically tagged PDFs—as a core systems-engineering requirement for both human users and LLMs. He explains why standard untagged PDFs act as pixel-level drawing instructions lacking reading order and semantic structure, forcing AI pipelines to rely on slow, error-prone OCR. Through a head-to-head benchmark comparing open-source OCR (Docling) against embedded tag extraction (iText), he shows how accessible semantic metadata improves speed, structural fidelity, and security in LLM data pipelines.

## Key Takeaways

- Accessibility principles—perceivable, operable, understandable, and robust—solve the same structural ambiguity problems for LLMs that they solve for assistive technologies.
- Standard PDFs use a low-level drawing language that places characters at pixel coordinates without semantic tags, whereas tagged PDFs embed an HTML-like structure tree (e.g., `H1`, paragraphs, tables, lists) alongside pixel-perfect rendering.
- In a benchmark converting a four-page test PDF containing tables, nested lists, tiny text, and a watermark into Markdown, OCR-based extraction with Docling took ~18 seconds (plus model warm-up), whereas extracting embedded tag metadata in Java with iText took 0.075 seconds—roughly 200 times faster.
- OCR extraction picked up hidden watermark text that the author did not intend as document content, illustrating a prompt-injection / jailbreak risk when untrusted OCR output is fed into LLM training or RAG pipelines, whereas tagged extraction excluded the watermark.
- Tagged extraction preserved nested sublist hierarchy accurately, while OCR flattened or lost sublist relationships, avoiding compounding structural errors downstream.
- Enabling PDF tagging flags in generation libraries and verifying that tags reflect author intent delivers accessibility, searchability, and higher-quality AI ingestion simultaneously.

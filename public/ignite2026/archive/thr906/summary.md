## Short Summary

Microsoft Ignite 2026 session THR906 explores frameworks and strategies for choosing, customizing, and evaluating AI models in healthcare and life sciences (HLS). The session breaks down the HLS market into three Ds (discovery, development, delivery), analyzes model selection across frontier, open-weight, and specialized models, and emphasizes rigorous continuous evaluation, hybrid composite architectures, and robust clinical governance.

## Key Takeaways

- Healthcare and life sciences are categorized into the 'Three Ds': discovery, development, and delivery, spanning diverse data modalities where 60-95% of data is non-text (e.g., diagnostic imaging, molecular structures, proteins).
- Model selection requires weighing four distinct options: frontier models (high reasoning, API-only, costly), open-weight models (lower reasoning ceiling, full data control, on-premise capable), specialized healthcare models (narrow use case, cost-effective), and composite architectures (orchestrating multiple models via harnesses).
- Public leaderboards and generic benchmarks are insufficient for clinical decisions due to test data leakage and lack of context, necessitating custom evaluation tailored to local price points, workflows, regional languages, and patient populations.
- AI adoption in healthcare is growing rapidly—with nearly 60% of US institutions using ambient scribing (20% fully rolled out, 40% in pilots)—yet 40% of AI initiatives fail or get canceled due to omitted pillars among performance, compliance, risk management, and tangible outcomes.
- Multi-step tasks (such as complex electronic health record actions or multi-step administrative workflows) suffer significant performance drops compared to short, single-turn tasks, but accuracy can approach 100% with optimized tool access and memory orchestration.
- Specialized models drastically reduce inference costs for heavy multimodal data (e.g., processing MRI scans with specialized vision models costs a fraction of general frontier models) while providing necessary grounding like bounding boxes and provenance.
- Healthcare AI governance mandates continuous monitoring, immutable audit trails complying with FDA/NIST/CHAI frameworks, and a counterintuitive UX where overrides are frictionless while acceptance requires deliberate friction to prevent automation bias.

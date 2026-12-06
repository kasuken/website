## Short Summary

Session ODSP2110 at Microsoft Ignite 2026 demonstrates an automated model evaluation and promotion framework built on Microsoft Foundry to help regulated enterprises safely scale foundation model adoption. Speaker Zach Richardson presents a structured pipeline that replaces risky "vibe" checks and operational freezes with versioned golden sets, multi-dimensional scoring, and human-signed scorecards. The demo highlights automated GitHub Actions workflows, OIDC authentication, and cost-aware quality metrics.

## Key Takeaways

- Microsoft Foundry serves as the central platform housing model vending deployments for baselines (e.g., Llama 4), judges (e.g., GPT-5.4), and candidates (e.g., Maverick and DeepSeek version 3.2).
- A versioned offline golden set of approximately 60 test cases evaluates quality, safety, FinOps, format/schemas, and out-of-context refusal handling (such as correctly refusing questions about private Terragrunt pins).
- A fast live pipeline runs an 8-case subset specifically to recheck safety and operational status right before governance reviews, avoiding stale scorecards without re-testing core quality.
- Cost is integrated directly into the evaluation scoring via 'cost per hard case won', ensuring models that consume excessive compute on difficult prompts do not win.
- The framework enforces a human-in-the-loop promotion gate where 'promote' and 'hold' are sibling outcomes requiring manual sign-off on a scorecard rather than automatic traffic changes.
- GitHub Actions authenticates into Azure via OIDC, eliminating long-lived credentials within the CI/CD evaluation workflows.
- Evaluation runs automatically dump detailed metrics and JSON scorecards into downloadable artifacts that provide defendable evidence for enterprise governance reviews.

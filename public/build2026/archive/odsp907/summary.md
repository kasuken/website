## Short Summary

An unnamed presenter (the session lists no speakers, and the closing section refers to Datadog's LLM Observability product) explains why the golden signals of latency, errors, traffic and saturation are necessary but insufficient for GenAI applications. The session extends them with three new dimensions, cost, safety and security, and quality, each with concrete metrics and tagging practices. The conclusion is that a 200 OK means nothing if the model hallucinates, leaks PII or burns budget token by token.

## Key Takeaways

- **Why GenAI Differs**: Four shifts break traditional monitoring: non-deterministic behavior, variable cost structure, new attack vectors and subjective quality.
- **Golden Signals Adapted**: Track latency per stage (RAG retrieval, LLM call, external APIs, total request) with median and P95/P99; segment errors beyond HTTP codes to include LLM model errors such as context length exceeded, safety filter triggers or overload; segment traffic by feature, user type and model; and watch saturation through GPU utilization and API rate limits.
- **Three Causes of Cost Surprises**: Token creep (quietly growing context windows), model drift (swapping to a bigger, slower, costlier model at the same volume) and uncached repeated calls.
- **Mandatory Cost Tagging**: Tag by feature (for example summarization), user or organization (chargeback and abuse detection), model or provider, and endpoint (region, environment) so spend can be attributed.
- **Threat Landscape and Metrics**: Critical risks are PII leakage and data exfiltration; high risks are prompt injection and jailbreaking; medium risks are denial of wallet and model extraction. Monitor prompt injection rate, PII detection rate, content moderation score and jailbreak attempts, since breaches do not look like errors.
- **Quality Metrics**: Quality has no ground truth and is context-dependent and subjective, so track hallucination rate, relevance score, user satisfaction, answer completeness, retrieval quality for RAG and response coherence.
- **Datadog LLM Observability**: The presenter's product pitch is a single place capturing latency, errors, tokens per second and rate limit usage, tracking model costs, evaluating prompt and response quality with tool-usage tracing, and masking PII and detecting prompt injection and unsafe content.

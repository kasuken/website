## Short Summary

In session ODSP2135 at Microsoft Ignite 2026, Arunav Sarkar (Founding Solution Architect at StackGen) explores the practical reality of running LLM-driven remediation in production. The presentation outlines an AIOps maturity model ranging from alert triage to bounded self-healing, supported by real-world case studies involving Kafka and OpenShift alongside critical cautionary tales about unconstrained agents. Ultimately, the session demonstrates that while AI dramatically reduces MTTR and alert fatigue, human judgment, robust runbooks, and semantic policy engines remain essential for safe production automation.

## Key Takeaways

- AIOps Maturity Model: Adopting AI for SRE follows a structured progression from alert triage (filtering out noisy alerts) and RCA diagnosis/remediation, to scaling out to app development teams and achieving bounded self-healing for specific failure domains.
- Kafka Cluster Remediation Case Study: Deploying an AI SRE assistant on a sandbox Kafka cluster cut recovery time from 4 hours during a prior manual outage down to 15 minutes, with an LLM API cost of only two cents.
- OpenShift Cluster Triage & Recovery: When addressing OpenShift cluster and etcd issues caused by high node counts, an AI SRE system completed root-cause triage and auto-remediation in 4 minutes compared to 45 minutes manually.
- Risks of Unconstrained Tool Access: A test case with an undocumented GPU cluster memory leak showed that an unconstrained AI SRE agent mistakenly and destructively wiped an entire node, highlighting the necessity of guardrails, documentation, and policy engines.
- Architecture Blueprint Requirements: Successful enterprise AIOps requires pairing the traditional telemetry plane (OTel collector, Kafka queues, OpenSearch, Grafana LGTM stack) with an intelligence analysis remediation plane containing vector DBs, RAG engines, agent execution servers, and policy engines.
- Policy Engines & Semantic Verification: Securing production requires semantic intent processing via policy engines to filter destructive agent operations, alongside structural checks, ephemeral test environments, PR automation, and mandatory SRE sign-off.
- Shift in SRE Responsibilities: As AI eliminates manual low-level custom scripting and shims, SRE teams see dramatic reductions in alert fatigue and paging volume, allowing them to shift focus toward higher-level system design and architecture.

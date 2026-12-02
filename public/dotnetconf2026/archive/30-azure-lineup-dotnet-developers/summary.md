## Executive Summary

In an action-packed 53-minute session at .NET Conf 2026, Matt Soucoup and Paul Yuknewicz demonstrated Azure's newest capabilities engineered specifically for .NET developers and AI coding agents. 

The presentation centered on four transformative cloud architectures:
1. **Azure Container Apps (ACA) Dynamic Sessions & Sandboxes**: Subsecond (<500ms) microVMs with Hyper-V isolation designed to sandbox untrusted agent tools, block unauthorized network egress, and strip Managed Identity credentials to prevent prompt injection and data exfiltration attacks.
2. **Azure Functions Hosted Skills & Canvas**: A new paradigm marrying declarative prompt definitions (`.agent.md`) with deterministic .NET microservices via the Model Context Protocol (MCP) and Durable Task Scheduler (DTS) for resilient, fan-out workflows.
3. **Azure AI Gateway**: Centralized API governance providing multi-model routing, automatic failover across foundation models, per-client token and monetary budgets, and pre/post policy hooks.
4. **Autonomous SRE Agent**: An incident response agent battle-tested across hundreds of thousands of internal Microsoft production incidents that autonomously executes Kusto (KQL) queries, correlates Application Insights telemetry, and mitigates outages at 2:00 AM before on-call engineers join the bridge.

---

## 1. Architectural Overview: Azure's Modern .NET Lineup

![Title: Azure's New Lineup for .NET Developers](/dotnetconf2026/archive/30-azure-lineup-dotnet-developers/screenshots/01_title_azure_lineup_dotnet.webp)

```mermaid
flowchart TD
    subgraph ClientAndAgent["Client & Agent Layer"]
        Dev["Developer / Copilot App Canvas"]
        AIAgent["Autonomous AI Agents (.NET Agent Framework)"]
    end

    subgraph AIGatewayLayer["Azure AI Gateway"]
        AIGateway["AI Gateway (Unified Well-Known Endpoint)"]
        Routing["Priority Model Routing & Automatic Failover"]
        TokenBudget["Per-Client Token & Monetary Budgets"]
    end

    subgraph ComputeAndSandbox["Serverless & Sandboxed Compute"]
        ACASandbox["ACA Dynamic Sandboxes (MicroVMs, <500ms Spin-up)"]
        EgressGuard["Egress Lockdown & Identity Stripping"]
        FlexFunc["Azure Functions Hosted Skills (.agent.md + DTS)"]
    end

    subgraph EnterpriseBacking["Enterprise Resources & Diagnostics"]
        Foundry["Azure AI Foundry & Foundation Models"]
        BlobQueue["Blob Storage & Service Bus / Storage Queues"]
        SRE["Autonomous SRE Agent (App Insights + KQL)"]
    end

    Dev --> ClientAndAgent
    AIAgent --> AIGateway
    AIGateway --> Routing
    Routing --> Foundry
    AIAgent --> ACASandbox
    ACASandbox --> EgressGuard
    AIAgent --> FlexFunc
    FlexFunc --> BlobQueue
    SRE --> EnterpriseBacking
```

---

## 2. Azure Container Apps (ACA) Dynamic Sandboxes

![ACA Sandboxes: MicroVMs Concept](/dotnetconf2026/archive/30-azure-lineup-dotnet-developers/screenshots/02_aca_sandboxes_microvms_concept.webp)

### MicroVMs for Production Workloads
Unlike pre-production staging sandboxes, **ACA Dynamic Sandboxes** are production-grade microVMs provisioned in **subsecond (<500ms)** latencies with Hyper-V level hardware boundary isolation:
- Fast cold starts matching process startup speeds.
- Full serverless lifecycle scaling strictly to zero when idle.
- Retains memory and state during an active session before instant teardown.

### Sandboxing the Tools (Hands), Not Just the Brain (Agent)

![Sandboxing Tools: Hands vs Brain](/dotnetconf2026/archive/30-azure-lineup-dotnet-developers/screenshots/03_sandboxing_tools_hands_vs_brain.webp)

Paul emphasized a critical security architectural principle: **sandbox the tools, not the agent**:
- The agent (LLM) is the "brain", generating plans and reasoning.
- The tools are the "hands" that reach into databases, file systems, and network services.
- If an untrusted document contains prompt injections or malicious scripts, executing the tool inside an isolated microVM prevents attackers from pivoting into private networks or corporate infrastructure.

### Live Demo: Untrusted Loan Document Processing

![Subsecond Sandbox Loan Analysis](/dotnetconf2026/archive/30-azure-lineup-dotnet-developers/screenshots/04_subsecond_sandbox_loan_analysis.webp)

In the demo, an agent inspected an unvetted loan application containing PII and potential malicious prompt payload. The .NET 10 microVM spun up subsecond, extracted the loan data, sanitized Social Security Numbers, approved the business logic, and destroyed the sandbox immediately.

---

## 3. Security Hardening: Egress Lockdown & Identity Stripping

![Security Egress Lockdown Policy](/dotnetconf2026/archive/30-azure-lineup-dotnet-developers/screenshots/05_security_egress_lockdown_policy.webp)

### 1. Zero-Trust Egress Lockdown
By default, the ACA sandbox infrastructure denies all outbound network traffic:
- If a malicious document injects code trying to `curl` sensitive data to an external command-and-control server, the network layer rejects the connection immediately.
- Egress rules can be selectively punched through only to specific whitelisted endpoints.

![Managed Identity Stripping](/dotnetconf2026/archive/30-azure-lineup-dotnet-developers/screenshots/06_managed_identity_stripping.webp)

### 2. Managed Identity Stripping
A common cloud exploit occurs when an attacker accesses the Azure Instance Metadata Service (`http://169.254.169.254`) to mint Azure Entra (Active Directory) tokens and escalate privileges. 
- ACA Sandboxes explicitly **strip Managed Identity credentials** from the sandbox environment.
- When rogue code requests tokens, the infrastructure returns null credentials, preventing token exfiltration and lateral movement into Key Vault or Azure SQL.

### Massive Burst Elasticity Demo

![Burst Scale 100 MicroVMs](/dotnetconf2026/archive/30-azure-lineup-dotnet-developers/screenshots/07_burst_scale_100_microvms.webp)

![C# ACA Sandbox Code in Visual Studio Code](/dotnetconf2026/archive/30-azure-lineup-dotnet-developers/screenshots/08_csharp_aca_sandbox_code.webp)

Paul demonstrated bursting **5 .NET 10 microVMs in under 1 second**, followed by a burst of **100 microVMs in groups of 10**, executing isolated workloads concurrently and shutting down to zero.

---

## 4. Azure Functions Hosted Skills & Copilot Canvas

![Azure Functions Hosted Skills Canvas](/dotnetconf2026/archive/30-azure-lineup-dotnet-developers/screenshots/09_functions_hosted_skills_canvas.webp)

### Declaring Skills in Markdown (`.agent.md`)

![Declaring Skills in .agent.md](/dotnetconf2026/archive/30-azure-lineup-dotnet-developers/screenshots/10_declaring_skills_in_agent_md.webp)

Azure Functions introduced **Hosted Skills**, allowing developers to declare agent skills using `.agent.md` files with YAML front-matter:

```markdown
---
name: PackageDamageInspector
trigger: http
route: /api/inspect-package
description: Inspects porch delivery photos for package damage using computer vision.
---

You are a delivery inspection assistant. You receive delivery photos from blob storage.
Inspect the box for tears, dents, or crushing.
If damaged, file a formal insurance claim and alert the claims adjuster.
If undamaged, tag the evidence as OK.
```

### Bridging Non-Deterministic LLMs with Deterministic .NET Code via MCP

![MCP Server Deterministic .NET Tools](/dotnetconf2026/archive/30-azure-lineup-dotnet-developers/screenshots/11_mcp_server_deterministic_dotnet_tools.webp)

Matt emphasized the distinction between **"squishy" LLM language tasks** and **deterministic C# business code**:
- LLMs handle ambiguity, user intent, and natural language.
- Deterministic .NET libraries handle image parsing, database writes, and queue messaging.
- Skills connect to .NET code via **`mcp.json`** configuring C# classes as Model Context Protocol tools.

![Photo Damage Analysis with Azure AI Foundry](/dotnetconf2026/archive/30-azure-lineup-dotnet-developers/screenshots/12_photo_damage_analysis_azure_foundry.webp)

In the demo, the skill called an MCP C# tool that read real box photos from Azure Blob Storage and dispatched them to **Azure AI Foundry** multimodal models to detect crushed box corners.

---

## 5. Resilient Orchestration: Durable Functions Task Scheduler (DTS)

![Durable Functions DTS Workflows](/dotnetconf2026/archive/30-azure-lineup-dotnet-developers/screenshots/13_durable_functions_dts_workflows.webp)

### Declarative Workflows with `workflows_enabled: true`
Complex business processes require durable execution guarantees. Adding `workflows_enabled: true` to `.agent.md` routes execution through the **Durable Task Scheduler (DTS)**:

![Durable Task Manager Canvas Fan-Out](/dotnetconf2026/archive/30-azure-lineup-dotnet-developers/screenshots/14_durable_task_manager_canvas_fanout.webp)

In the demo:
1. **Fan-Out Batch Execution:** The agent received a batch of 20 delivery photos and fanned out parallel analysis across DTS worker nodes (10 concurrently).
2. **Deterministic Follow-Up:** For damaged packages, DTS filed database claims, sent notices to an Azure Storage Queue, and tagged Azure Blob metadata (`inspection: damaged` vs `inspection: ok`).
3. **Crash Recovery:** If any node fails mid-execution, DTS resumes from the journaled state snapshot without reprocessing finished images.

---

## 6. Azure AI Gateway: Routing, Failover, and Token Governance

![AI Gateway Model Routing & Failover](/dotnetconf2026/archive/30-azure-lineup-dotnet-developers/screenshots/15_ai_gateway_model_routing_failover.webp)

### Unified Well-Known Endpoint
Developers target a single well-known endpoint (e.g., `https://quickjoy.azure-api.net/v1`) using model aliases (`latest-reasoning`, `latest-mini`):
- **Priority Routing & Automatic Failover:** Traffic routes to primary high-capability models (e.g., GPT 6.1 Soul). If quota is exceeded or rate-limiting kicks in, traffic automatically fails over to backup models or alternative providers without client-side error handling.
- **Traffic Splitting:** Dynamically split traffic percentages between model versions for A/B testing.

![AI Gateway Token Budget Policies](/dotnetconf2026/archive/30-azure-lineup-dotnet-developers/screenshots/16_ai_gateway_token_budget_policies.webp)

### Per-Client Token & Monetary Budgets
- Enforces strict monthly token and monetary budgets per client or department.
- Identified securely via **Azure Managed Identity** or scoped API keys.
- Pre- and Post-Execution Hooks: Call Azure Functions to enforce external safety guardrails, log telemetry, or redact sensitive data before reaching the model.

---

## 7. Autonomous SRE Agent: Cloud Reliability at Scale

![Autonomous SRE Agent Incident Canvas](/dotnetconf2026/archive/30-azure-lineup-dotnet-developers/screenshots/17_autonomous_sre_agent_incident_canvas.webp)

Paul revealed the **Autonomous SRE Agent**, developed internally by Microsoft and used to manage **hundreds of thousands of cloud incidents**:
- **Triggered Automatically:** Subscribes to ServiceNow, PagerDuty, and Azure Monitor alerts.
- **Automated Root-Cause Analysis:**
  - Evaluates whether incidents stem from application code bugs or infrastructure exhaustion.
  - Automatically writes and executes complex **Kusto Query Language (KQL)** queries against Application Insights.
  - Formulates and tests hypotheses against telemetry logs.
- **Automated Mitigation:** Executes approved runbooks (e.g., scaling container instances or rolling restarts) to restore service availability at 2:00 AM before on-call engineers even log on.
- **Full Auditability:** Engineers can view the complete runbook execution trail, verify the exact KQL queries executed, and inspect the decision graph.

---

## Key Takeaways

| Technology | Purpose | Core Advantage for .NET Developers |
|---|---|---|
| **ACA Dynamic Sandboxes** | MicroVM tool execution (<500ms) | Isolates dangerous agent tools; blocks egress; strips Managed Identity. |
| **MicroVM Burst Scaling** | High-density serverless compute | Bursts 100+ isolated .NET instances in seconds; scales to zero. |
| **Functions Hosted Skills** | Declarative `.agent.md` triggers | Connects LLM prompts to deterministic C# APIs via HTTP, queues, timers. |
| **MCP Server Integration** | Tool connectivity | Replaces custom tool glue with standardized Model Context Protocol JSON. |
| **Durable Task Scheduler (DTS)** | Stateful workflow orchestration | Reliable fan-out/fan-in batch image processing with automatic recovery. |
| **Azure AI Gateway** | Centralized model proxy | Multi-model priority failover, per-client token budgets, zero redeploys. |
| **Autonomous SRE Agent** | Cloud incident triage | Autonomously writes KQL queries, investigates alerts, and mitigates outages. |

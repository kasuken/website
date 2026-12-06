## Short Summary

In session ODSP2201 at Microsoft Ignite 2026, Sean Patten (founder of Eido) demonstrates how to scale AI-driven software development safely using BuildEngine by Eido inside an organization's Azure tenant. The session showcases a parallelized engineering workflow governed by Microsoft Foundry, where distinct AI models are assigned to specific pipeline stages (design, build, review, and QA) under strict human approval gates, budget controls, and audit history. It also highlights the integration of Windows 365 for Agents to spin up isolated cloud environments for automated testing and visual evidence capture.

## Key Takeaways

- Eido Build is deployed directly into your Azure tenant via the Azure Marketplace, ensuring orchestration, execution, and operational data remain secure without running untrusted tasks on local developer laptops.
- Microsoft Foundry provides governed access to models (such as Claude Opus, Claude Sonnet Fast, DeepSeek V4 Pro, OpenAI Astra, and Kimi) without scattering API keys or sending intellectual property outside the region, with consumption counting towards MACC spend.
- Workflows support stage-specific model routing—using Claude Opus for deep reasoning in design, Claude Sonnet Fast for building, DeepSeek for code review to prevent self-review bias, and specialized models for QA.
- Work items run in parallelized lanes through structured stages (design, refine, build, code review, QA, and merge) rather than single-threaded developer assistance, significantly accelerating delivery.
- Windows 365 for Agents and Cloud PCs provide short-lived, isolated virtual environments during the QA stage to execute tests, interact with applications, take screenshots, and produce verifiable audit evidence.
- Granular governance features include per-stage budget caps, team-based permissions, customizable approval gates, and a centralized audit history for every action performed by AI agents.

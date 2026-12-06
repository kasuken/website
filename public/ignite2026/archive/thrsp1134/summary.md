## Short Summary

This Microsoft Ignite 2026 session explores how to trace, evaluate, monitor, and test reliable AI agents using Microsoft Foundry and Datadog Agent Observability. Using a practical retail scenario from "Fieldwork Sporting Goods," the speakers demonstrate how silent failures like unauthorized cross-customer address changes, outdated policy hallucinations, and runaway token costs escape traditional monitoring. They present a repeatable DevOps loop to catch regressions, score non-deterministic behavior, and validate agent updates before production deployment.

## Key Takeaways

- Leveraged Microsoft Foundry and its model catalog to rapidly build, connect to backend knowledge bases, test, and publish AI agents via the Foundry agent service.
- Integrated Datadog Agent Observability using OpenTelemetry or LLM observability SDKs to trace every model call, tool discovery, latency, and token expenditure end-to-end.
- Addressed critical silent failures in AI apps—such as security breaches (unauthorized order modifications), accuracy regressions (outdated return policies like Air Canada's bereavement policy incident), and cost spikes from endless tool-calling loops.
- Implemented custom evaluations (such as customer isolation checks) alongside built-in checks for hallucinations and prompt injections to deterministically score non-deterministic AI outputs.
- Configured automated alerts on failed evaluations that integrate with Bits AI (Datadog's AI assistant) to investigate issues and draft remediation pull requests.
- Established AI unit testing by saving production request traces as test datasets and running comparative evaluations between baseline and updated agent versions before shipping changes.
- Provisioned Datadog through the Azure Marketplace to utilize a 14-day free trial, automatically wire up infrastructure telemetry, and count spending toward Azure MAC (Microsoft Azure Consumption) commitments.

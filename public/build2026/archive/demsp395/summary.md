## Short Summary

Microsoft partner solution architect Mike Richter outlines how Elastic runs natively on Azure, then Elastic product manager Deepti Dheer demos Elastic Agent Builder as a "context engine" that unifies siloed data. Using a bank customer-support scenario, she builds a custom skill and tools, then pulls in a SharePoint policy through a connector, checks GitHub for impacting engineering issues, and sends a summary to Slack after user approval. The pitch is higher-quality, token-optimized answers with transparent reasoning and governed access.

## Key Takeaways

- **Elastic on Azure**: Available in about 15 Azure regions (hosted and serverless), purchasable with Azure commitment dollars via Elastic Cloud or Microsoft Marketplace on a single bill, with Entra ID sign-in, private link connectivity into your VNet, and no egress or extra-region latency.
- **Foundry models reuse**: Models you already have through Microsoft Foundry (including Anthropic and OpenAI models) can power Elastic agents; Agent Builder runs in Azure, with endpoints for Foundry agents, Copilot Studio, MCP and non-Microsoft targets.
- **Context engine**: Aligns data from silos using shared metadata, for example recognizing first name, email and phone as personal information even when it arrives from a Salesforce connector, which supports governance and avoids recomputing meaning. The speaker cited a token usage reduction of up to 34% (the transcript's lower bound is garbled).
- **Transparent reasoning**: The UI shows which tools, skills and plugins were called, and responses can include a saveable dashboard rather than only text.
- **Skills keep agents in a swim lane**: Skills bundle instructions, format and associated tools; Elastic ships built-in skills, and the demo created a custom "financial exposure report" skill.
- **Custom tools four ways**: Tools can be built from ES|QL queries, indexed data (a financial policy lookup), workflows, or MCP.
- **Connectors for federated search**: SharePoint, GitHub and Slack connectors retrieved a case-specific policy and ranked GitHub issues affecting the case, all in one conversation.
- **Approval for write actions**: A workflow posting the summary to Slack requested user approval first because write operations can be risky. Free Elastic credits of up to $1,000 were offered at the booth.

## Short Summary

In session ODSP2149 at Microsoft Ignite 2026, Raul Alexander Bergen from getAbstract demonstrated how integrating curated, verified regulatory knowledge into Microsoft 365 Copilot helps AI agents navigate complex multi-market compliance rules. Using Copilot Cowork, Copilot Studio, and getAbstract's compliance layer connected via a plugin and MCP server, organizations can automatically evaluate marketing campaigns, green claims, and consent rules against official regulations. The session featured live demonstrations of cross-market compliance checks and continuous asset monitoring within Microsoft Teams, backed by verifiable audit trails and signed receipts.

## Key Takeaways

- **getAbstract Compliance Layer Integration**: getAbstract provides a curated, verified knowledge layer of legal and compliance rules integrated into Microsoft 365 Copilot via a Copilot Cowork plugin and into Copilot Studio as an MCP server tool.
- **Marketing Compliance Scope**: The compliance layer currently covers 163 verified rules across the EU, Germany, France, the US federal level, and California, targeting AI content labeling, green/environmental claims, pricing, email, and consent.
- **Separation of Facts and Rules**: AI agents never interpret laws directly; instead, they describe their output facts using a fixed structured form, while plain deterministic code matches those facts against verified rule conditions.
- **Nordwind Outdoor Launch Demonstration**: Demonstrated drafting ads and emails for the 'Arctic Shell Jacket' across four markets, instantly catching regional variations such as Germany banning offset-based 'climate-neutral' claims and California requiring AI content disclosures.
- **Continuous Monitoring via Teams**: Showcased a compliance desk agent built in Copilot Studio and deployed in Microsoft Teams that continuously checks live assets (e.g., reviewing 148 assets and flagging 37 non-compliant items when rules change).
- **Verifiable Signed Receipts**: Every evaluation returns a signed receipt containing the specific market, versioned law and article, effective date, official source, last verification date, and concrete remediation steps.
- **Cross-Industry Extensibility**: The architectural pattern extends beyond marketing to HR cross-border employment rules, product launches, customer service disclosures, and team training updates.

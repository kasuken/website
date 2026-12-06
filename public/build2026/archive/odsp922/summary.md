## Short Summary

Elastic's Greg Crist and Jonathan Simon demonstrate how to upgrade an existing e-commerce application with conversational, agentic search using the now generally available Elastic Agent Builder and models deployed in Microsoft Foundry without rebuilding the app. Crist introduces Elastic's native availability on the Azure Marketplace and its context-engineering role alongside Azure OpenAI and Foundry IQ. Simon then demos the React and Python FastAPI "Wayfinder Supply Company" camping gear site, building a CRM lookup workflow, wrapping it as an MCP tool, wiring a Trip Planner Agent to a freshly deployed Mistral Large 3 model in Microsoft Foundry, and integrating the agent back into the live web storefront.

## Key Takeaways

- Elastic Serverless (spanning Search, Observability, and Security) is available natively on the Microsoft Marketplace, and Elastic Agent Builder is officially generally available (GA) for production workloads.
- On the Wayfinder Supply Company storefront, Elastic demonstrates moving from lexical search (where "coats" returned zero matches for "jackets") to vector-backed hybrid search via the Elastic Inference Service, and then to conversational agentic search.
- Using Microsoft Foundry, Simon deploys a Mistral Large 3 base model and connects it into Elastic Agent Builder via an Azure connector using the target URI and API key.
- Inside Agent Builder, Simon creates a YAML/step workflow ("Get Customer Profile") that sends an HTTP POST to an external CRM MCP server with retry and delay `on-failure` handlers, wraps it as a Workflow tool (noting every Agent Builder tool is automatically exposed as an MCP tool), and assigns it alongside `Product Search`, `Get User Affinity` (ESQL clickstream query), and `Check Trip Safety` (weather MCP workflow) to a custom `Trip Planner Agent`.
- Testing inside both Agent Builder and the live Wayfinder React/FastAPI app shows the agent reasoning across dates, weather/road alerts, customer profile, and catalog inventory to produce a 3-day Yosemite itinerary with direct add-to-cart gear recommendations.
- Every agent built in Elastic Agent Builder exposes a REST API (and the agent can even generate its own Python `requests` integration snippet), allowing existing apps to embed agentic experiences with minimal backend glue.

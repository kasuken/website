## Short Summary

Microsoft Ignite 2026 session BRK555, "Lost in San Francisco: Build AI agents that find their way," demonstrates how developers can build grounded, observable AI agents using Microsoft Foundry, GitHub Copilot, VS Code, the Microsoft Agent Framework, and Model Context Protocol (MCP). Presenters Anthony Bartolo and Hank Bowman walk through a live-coded "Lost in the City" game where an agent utilizes MCP tools, Agent-to-Agent (A2A) collaboration, and Foundry IQ knowledge retrieval to navigate San Francisco. Additionally, the session highlights hosted agents in Microsoft Foundry and announces an 11-city road tour for the new Lost in City Challenge OpenHack.

## Key Takeaways

- Microsoft Agent Framework is used as a Python-based agent harness to manage message loops, instructions, and connections to models like GPT-5.6 and GPT-6 Luna hosted in Microsoft Foundry.
- Model Context Protocol (MCP) provides an open standard for agents to dynamically discover and connect to external tools, data sources, and server-defined prompts.
- Agent-to-Agent (A2A) communication enables cross-framework collaboration, demonstrated by Agent 42 combining Azure Maps real-time traffic data and weather APIs to recommend optimal transit.
- Foundry IQ offers managed retrieval-augmented generation (RAG) by exposing an MCP server that answers natural language queries directly from uploaded document collections (e.g., markdown city guides).
- Hosted agents in Microsoft Foundry allow packaging agents into containers and deploying them via Azure CLI for automatic versioning, scaling, security, and trace observability.
- GitHub Copilot and VS Code integration supports developers via the Foundry Toolkit extension and enforces organizational rules through custom "skills" (such as privacy guidelines prohibiting real name collection).
- The Lost in City Challenge OpenHack was announced as an upcoming 11-city challenge-based training road tour across North and South America.

## Short Summary

Jeff Vestal of Elastic demonstrates giving a code-review agent "memory" of past production incidents. A GitHub Action calls an Elastic Workflow, which invokes an Elastic Agent Builder agent that searches OpenTelemetry traces and incident post-mortems in Elasticsearch. For a PR on a fictional e-commerce store ("Wayfinder") that removes an atomic inventory checkout, the agent flags a race condition that caused an incident on April 7. He then shows the same data reachable from VS Code via Copilot and the Elastic MCP server, where Copilot fixes the code and a 20-request test confirms only one buyer wins.

## Key Takeaways

- **Review against history, not just syntax**: The goal is to move from "the code looks correct" to "this PR will cause the same incident as last month" by checking PRs against OTel traces and post-mortems.
- **Architecture**: GitHub Actions fire on a PR, call an Elastic Workflow URL, which calls an Elastic Agent Builder agent; if it matches an incident, a comment is posted back on the PR. It takes about a minute depending on data volume.
- **Concrete, cited findings**: The agent's comment said the PR reintroduces a critical race condition, citing the April 7 incident (504 gateway timeouts), sample traces, 847 lock-contention events, and a drop in sale success rate from 99.7% to 76%, plus a suggested fix.
- **Semantic search via ES|QL**: The agent's tools are ES|QL queries (SQL-like) for similar traces by HTTP route, latency spikes, and incidents. The MATCH function performs semantic/vector search using Jina AI embeddings generated in-cluster over post-mortems and comments.
- **Agent configuration**: Custom instructions define the reviewer role and steps (fetch diff, identify routes, look for patterns not keywords, explain matches with examples); skills (for example a race-condition skill created from an RCA) add domain knowledge, while tools provide functions.
- **Usable by developers directly**: Developers can chat with the agent in Kibana before opening a PR, and automated runs are stored in the conversation history.
- **Copilot plus Elastic MCP server**: The agent's tools are exposed over MCP, so in VS Code Copilot can call "find similar traces" and "search incidents", explain a PR comment and apply the fix (safer DB statement, extra check; the speaker noted it is not truly transactional and could use a SQL transaction).
- **Start incrementally**: You can adopt only part of it, such as adding OTel latency-spike checks to a GitHub Action, and load lessons from dev post-mortems too.

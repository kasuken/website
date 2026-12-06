## Short Summary

Ari LiVigni and Alejandro Menocal from GitHub demonstrate GitHub Agentic Workflows, where automation is described in markdown, compiled into a GitHub Actions lock file and run by an AI agent. Using a GitHub Skills exercise with a fictional website, they set up the repo, use the agentic workflow agent to author a workflow that keeps site content current from GitHub blog and changelog updates, and compile it. The live demo hit front matter permission errors that illustrate the security model, and the feature is slated for public preview the following week.

## Key Takeaways

- **Markdown Instead of YAML**: Workflows are written in natural language markdown with front matter, which can be authored with Copilot and then compiled. Use cases include triaging test failures, daily repo reports, opening PRs, fixing CI and updating stacks or docs.
- **Model Choice**: The agents behind it can be Copilot, Claude, Codex or Gemini, and there is a growing ecosystem of example workflows on a companion website. Public preview was announced for the following week.
- **Setup Creates Scaffolding**: Running the setup command creates a PR that adds a markdown agent file under the .github directory, an installed skill, Copilot setup steps and an MCP server config. The team then selects the agentic workflow agent and prompts it to create the workflow.
- **Compile Step and Lock File**: The markdown file must be compiled, generating a YAML lock file that is the actual Actions workflow. You check in both, edit the markdown, and can run on a schedule or on demand just like any Actions workflow.
- **Safe Outputs Security Model**: The agent only gets read access to the repository. Writes such as creating an issue or pull request are performed by a separate, post-agent safe output step, so the agent cannot delete code or hallucinate destructive changes, and a human reviews the PR.
- **Compiler Enforces Permissions**: In the demo the compiler rejected `contents: write` and told them to use safe outputs, and further edits were needed to the front matter (tools allowed, safe output settings, pull request write) before it compiled.
- **Hands-On Exercise**: The GitHub Skills exercise (via a QR code) walks through the process using your own handle, and the presenters said they would keep iterating on it.

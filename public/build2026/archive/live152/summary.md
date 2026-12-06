## Short Summary

Burke Holland sits down with Evan Boyle, engineering manager for the Copilot CLI, SDK, agent loop, and GitHub app teams, to tour the latest capabilities in GitHub Copilot CLI. Evan demonstrates an Electron "goblin mode" Octocat app built live in 20–25 minutes from 60 audience-submitted GitHub issues using plan mode, autopilot, and hands-free voice dictation. The session highlights multi-session background multiplexing (`/new` and `/sessions`), clickable TUI navigation for issues and PRs, multi-model code review (`/review`), ambiguity elicitation, custom instructions, and local NVIDIA Nemotron speech-to-text models via `/voice`.

## Key Takeaways

- **Rich clickable TUI & GitHub integration**: Copilot CLI features a rich terminal UI where pressing Tab reveals open repository issues, pull requests, and gists, and users can even click tabs with a mouse.
- **Parallel session multiplexing**: Using `/new` and `/sessions`, developers can spin up and background multiple concurrent agent conversations inside a single terminal window—for example, closing implemented GitHub issues in one session while researching open issues in another.
- **Hands-free `/voice` with local Nemotron models**: Holding Spacebar triggers streaming local speech recognition powered by downloadable ~700 MB NVIDIA Nemotron models (English and Spanish) with zero cloud inference calls.
- **Multi-model `/review` & elicitation**: Running `/review` lets developers compare findings across multiple models (e.g., Sonnet 4.6, GPT-5.5, and Gemini) and surface only consensus issues, while interactive elicitation prompts clarify ambiguous scopes like commit ranges.
- **Live community-driven Electron app demo**: In an earlier session with Cassidy, Evan used plan mode and autopilot on 60 audience issues to build an Electron Octocat widget with "goblin mode" purring/meowing sounds in ~25 minutes (~1,300 credits / $5–$10).
- **High-velocity AI dogfooding & custom brevity**: Evan notes his 10-person team shipped 2,000 PRs in March across the CLI, SDK, agent loop, and GitHub app, and demonstrates using voice dictation to append concise-response rules into personal/repo Copilot instructions.

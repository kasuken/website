## Short Summary

John Maeda interviews Ollama co-founder Michael Chiang and engineer Parth Sareen about running open models locally and in the cloud. Sareen demos `ollama launch` connecting GitHub Copilot CLI to local or cloud models, and the group discusses which workloads suit local versus cloud, and the rise of personal agents. The conclusion is that the future is hybrid, with local models for simple or private tasks and cloud models for heavier work.

## Key Takeaways

- **What Ollama Does**: It is the easiest way for developers to run open models locally, or via Ollama's privacy-centered cloud service when local compute is not enough. Chiang says coding and agents became its number one use case.
- **Seamless Local to Cloud**: Open models are offered both locally and in the cloud, and the experience is meant to feel identical, so developers can scale up when a task outgrows local hardware.
- **`ollama launch` Demo**: The tool connects favorite integrations to local or cloud models. Sareen showed GitHub Copilot CLI with access to GitHub: it checked for open PRs, found none, built a plan, used sub-agents to explore the repo, and executed in autopilot mode.
- **Supported Integrations**: Besides Copilot CLI, Ollama supports VS Code, Hermes, OpenClaw and many others, listed at ollama.com.
- **Local vs Cloud Workloads**: Sareen runs sensitive tasks, such as calendar access and bank statement review, fully locally. He uses bigger open models through Ollama for coding agents. Users also run RAG pipelines and custom CLI tools through it.
- **Personal Agents Trend**: Sareen says personal agents have been the 2026 theme, with models improving at tasks like email and calendar in a safe manner. Chiang cites users running agents each morning to plan their day.
- **Hybrid Future**: Chiang expects local models to handle simpler tasks and cloud models heavier ones, likened to the PC plus cloud offload.
- **Design Philosophy**: The product is deliberately simple and monochromatic, staying in the background. The llama mascot, designed by Chiang's wife, is a bump on the head, three bumps on the side, two ears and a round nose.

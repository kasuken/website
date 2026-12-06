## Short Summary

Monica Cisneros, Senior Product Marketing Manager for Windows, interviews Scott Hanselman about the OpenClaw demo in the Build keynote. Hanselman explains how he built a Windows companion app for OpenClaw that mirrors the Mac app, how that led to collaboration with OpenClaw creator Peter, and why the open source community works the way it does. They also cover containment versus containers, running parallel agents with Git worktrees, and the future of dynamic agent policies.

## Key Takeaways

- **Windows Companion App**: Hanselman built a Windows OpenClaw companion app after seeing the Mac one, aiming first for one-to-one parity. He calls it the "ultimate Hello World" to prove Windows is a strong platform for any agent, and a proof of concept for improving the platform.
- **Community Outreach**: He says 99% of open source is community, and collaboration often starts with a simple message. He describes the "yes, and" improv dynamic among contributors such as Peter, Vincent Koc and others.
- **High Agency, Not Vibes**: Citing Vincent Koc, he says OpenClaw values people who just fix things. He stresses that the project is AI-augmented engineering at scale, with unit, integration and smoke tests that stop bad changes.
- **Containers vs Containment**: Hanselman describes containment as a spectrum, not a three-position slider: process, session, micro-VM or full VM. Linux containers are one implementation. He mentions WSLC, a container runtime that runs containers on Windows through WSL, and MXC, which launched and will keep improving.
- **Scoped Access Example**: An agent that calls Work IQ for Outlook calendar data should not reach a Google calendar or write stray files. It should have access to do its job and nothing more.
- **Git Worktrees for Parallel Agents**: He runs three to five agents in parallel using worktrees, where the OpenClaw community sometimes runs dozens. The GitHub Copilot app has built-in worktree support, and he likes pairing it with Windows and a Dev Drive.
- **Dynamic Policies**: He expects policy engines to generate per-tool-call containment dynamically, invisible to users and controlled by IT, so that a working container is never noticed.

## Executive Summary & Core Philosophy

The Day 2 Keynote for .NET Conf 2026 focuses on the radical transformation of **Visual Studio** in the era of generative AI and autonomous agents. Visual Studio is engineered specifically for **professional developers and enterprise engineering teams**. 

### The Guiding Theme: *"Code as an Asset, Not an Artifact"*
Mads Kristensen contrasted professional development with transient "vibe coding":
- In hobby or throwaway coding, code is treated as an ephemeral artifact—often neither read nor inspected.
- For professional teams, **code is a mission-critical business asset**. It must pass rigorous quality gates, security audits, accessibility standards, and privacy compliance. It must be readable, reviewable, verifiable, and maintainable for decades.
- Visual Studio’s mission is to empower developers to treat code as an asset whether written by a human, an agent, or a hybrid team.

![Code as an Asset, Not an Artifact](/dotnetconf2026/archive/02-visual-studio-keynote/screenshots/01_vs_code_as_asset.webp)

### Engineering Velocity Driven by Community Feedback
Thanks to user reports and internal AI acceleration, the Visual Studio engineering team reached new milestones:
- **~27 user-reported bugs resolved per workday**.
- **~2 customer feature requests implemented per workday**.

![Visual Studio Community Velocity](/dotnetconf2026/archive/02-visual-studio-keynote/screenshots/02_vs_community_velocity.webp)

---

## Deep Dive: GitHub Copilot & AI Capabilities in Visual Studio

The cornerstone of the keynote was an extensive look into how GitHub Copilot and autonomous agents have been deeply integrated into Visual Studio.

---

### 1. Unified Copilot SDK Migration & Shared Engine
The Visual Studio team **completely removed the old proprietary AI harness** and migrated Visual Studio directly onto the **GitHub Copilot SDK**—the identical engine powering the GitHub Copilot CLI and VS Code.

#### Why this matters:
- **Cross-Platform Parity:** Capabilities, prompt evaluation, model routing, and core behavior are identical across Visual Studio, VS Code, and terminal CLI environments.
- **Shared Ecosystem:** Skills, custom instructions, and agents authored for one tool work immediately across all of them.

![Copilot SDK Migration](/dotnetconf2026/archive/02-visual-studio-keynote/screenshots/07_copilot_sdk_migration.webp)

---

### 2. Real-Time Copilot Steering
Previously, if Copilot went down the wrong path during a long prompt response, developers had to hit "Stop" or cancel and re-prompt from scratch. 

Visual Studio now introduces **Steering**:
- Developers can type steering instructions directly into an active, running Copilot generation.
- The agent adapts its execution in real time without losing prior conversational context or aborting the current turn.

![Copilot Steering](/dotnetconf2026/archive/02-visual-studio-keynote/screenshots/08_copilot_steering.webp)

---

### 3. Extensibility: Skills, Agents & MCP Servers
With the Copilot SDK under the hood, Visual Studio gains full support for:
- **Custom Agent Skills:** Domain-specific procedural workflows (such as `.NET Skills` from `github.com/dotnet/skills`).
- **Specialized Sub-Agents:** Assigning discrete roles (e.g., Code Reviewer, Janitor, Benchmark Runner).
- **Model Context Protocol (MCP) Servers:** Connecting local and remote MCP servers directly into Visual Studio to supply external databases, internal APIs, or documentation context.

---

### 4. Bring Your Own Key (BYOK) & Model Flexibility
Visual Studio now officially supports **Bring Your Own Key (BYOK)**:
- Connect to any **OpenAI-compatible API endpoint**.
- Works with commercial cloud providers, self-hosted open-weights models (via vLLM, Ollama, etc.), or strictly air-gapped on-premises inference endpoints behind corporate firewalls.
- Crucial for enterprises with strict compliance, security, and data governance policies.

![Copilot Bring Your Own Key (BYOK)](/dotnetconf2026/archive/02-visual-studio-keynote/screenshots/09_copilot_byok.webp)

---

### 5. Copilot Autopilot & Decoupled Session Architecture
Visual Studio introduces **Autopilot**, enabling long-running autonomous development loops that can run for hours, orchestrating complex refactorings and spawning sub-agents.

#### Architectural Breakthrough: Solution-Decoupled Sessions
- Previously, closing or reloading a solution terminated the active AI chat session.
- In v18.12, Copilot chat sessions are **physically decoupled from the Visual Studio solution lifecycle**.
- If an agent needs to reload projects, switch Git branches, or close/re-open solutions, the Copilot session and its background agents **continue running without interruption**.

![Copilot Autopilot & Decoupled Sessions](/dotnetconf2026/archive/02-visual-studio-keynote/screenshots/10_copilot_autopilot_decoupled.webp)

---

### 6. Copilot Deep Knowledge of the Running Application

Visual Studio gives Copilot direct access to runtime tools that no standalone chat assistant possesses:

#### A. Autonomous UI Automation & Verification
- When assigned a UI or frontend bug, Copilot does not just write code—it verifies the fix itself.
- Copilot launches the application, uses UI automation to navigate screens and click elements, triggers the bug reproduction flow, and captures screenshots to verify the fix before submitting.

![Copilot UI Automation](/dotnetconf2026/archive/02-visual-studio-keynote/screenshots/11_copilot_ui_automation.webp)

#### B. AI-Powered Crash Dump Analysis
- Analyzing Windows `.dmp` crash files has historically required deep WinDbg knowledge.
- Copilot can now open and analyze crash dumps directly inside Visual Studio, inspecting call stacks, analyzing memory corruption, and isolating root causes automatically.

![Copilot Crash Dump Analysis](/dotnetconf2026/archive/02-visual-studio-keynote/screenshots/12_copilot_dump_analysis.webp)

#### C. PerfTips & AI Profiler Integration
- During step-debugging, the blue **PerfTip** showing elapsed execution time (e.g., `elapsed 200ms`) now includes a direct Copilot button.
- Developers can prompt: *"Can you make my app run faster?"*
- Copilot automatically spins up the Visual Studio Profiler, writes micro-benchmarks, identifies hot paths and allocation spikes, applies code optimizations, re-runs benchmarks to prove speedup, and executes unit tests to ensure no regressions.

![Copilot + Profiler Integration & PerfTips](/dotnetconf2026/archive/02-visual-studio-keynote/screenshots/13_copilot_profiler_perftips.webp)

---

### 7. Workflow Roundtripping (CLI ↔ Visual Studio)
Developers frequently start tasks in terminal environments using GitHub Copilot CLI. Visual Studio now supports **Session Roundtripping**:
- Seamlessly import an ongoing Copilot CLI session directly into Visual Studio.
- Pick up right where the terminal left off, instantly gaining access to Visual Studio's interactive debugger, diagnostic tools, and profiler.

![Copilot CLI to Visual Studio Roundtripping](/dotnetconf2026/archive/02-visual-studio-keynote/screenshots/14_copilot_cli_vs_roundtripping.webp)

---

### 8. Multi-Agent Concurrency: Git Worktrees & Submodules
To support multiple background agents working simultaneously on the same repository:
- **First-Class Git Worktree Support:** Autonomous agents can each execute in dedicated worktrees (isolated working copies) without locking files, thrashing build outputs, or causing git merge conflicts.
- **Git Submodules:** Full cross-module branch, commit, and pull request management for massive enterprise repos.

![Git Worktrees for Multi-Agent Concurrency](/dotnetconf2026/archive/02-visual-studio-keynote/screenshots/15_vs_git_worktrees_agents.webp)

---

### 9. In-IDE Pull Request Reviews with Copilot
Visual Studio v18.12 brings the full Pull Request lifecycle into the IDE:
- Authors and reviewers no longer need to switch between the IDE and `github.com` or Azure DevOps.
- Copilot chat sessions actively participate in PR reviews, leveraging previous discussion history to generate PR summaries, identify edge cases, and propose targeted inline revisions.

![In-IDE Pull Request Review with Copilot](/dotnetconf2026/archive/02-visual-studio-keynote/screenshots/16_copilot_pr_review_ide.webp)

---

### 10. Democratizing the "Rockstar Debugger"
Mads highlighted that every engineering team has "that one person" who knows how to debug the nastiest production crashes, async deadlocks, or memory leaks. 

By integrating Copilot deeply with WinDbg dump analysis, the memory profiler, and UI automation, Visual Studio **democratizes advanced debugging**, enabling every developer on the team to troubleshoot like a seasoned diagnostic expert.

![Democratizing the Rockstar Debugger](/dotnetconf2026/archive/02-visual-studio-keynote/screenshots/17_copilot_democratizing_debugger.webp)

---

## Core IDE Improvements & Productivity Delighters in Visual Studio 18.12

Beyond AI, Visual Studio 18.12 delivers significant core IDE performance and developer ergonomics:

### 1. UI Responsiveness & Batch Updating
- Background thread execution prevents UI thread freezing.
- Solution Explorer, Git Version Control, and Error List now use **batch updates**, virtually eliminating UI lag during large branch switches or build cycles.
- WinForms and XAML designers launch and render noticeably faster.
- New item template loading and solution closing are snappier.
- **Test Explorer:** 25% faster Live Unit Testing execution with xUnit.

![Visual Studio 18.12 Performance & Responsiveness](/dotnetconf2026/archive/02-visual-studio-keynote/screenshots/03_vs18_12_performance.webp)

---

### 2. Fast-Fail on Build
- A top community-requested feature: in massive multi-project solutions (demonstrated with **Orchard Core**, containing hundreds of projects), MSBuild previously continued building remaining projects even when an upstream dependency failed.
- New toggle in **Tools → Options**: **"Stop build on first project error"**.
- Stops compilation immediately at the first failure, drastically shortening the inner loop for both human developers and autonomous agents.

![Fast-Fail on Build](/dotnetconf2026/archive/02-visual-studio-keynote/screenshots/04_vs_fast_fail_build.webp)

---

### 3. EditorConfig Column Rulers
- Visual Studio now supports drawing vertical guideline rulers based on the `.editorconfig` property:
  ```ini
  max_line_length = 120
  ```
- Also supports the proposed multi-column syntax:
  ```ini
  rulers = 80, 120
  ```
- Especially valuable for Markdown documentation and enforcing team code style guidelines.

![EditorConfig Column Rulers](/dotnetconf2026/archive/02-visual-studio-keynote/screenshots/05_vs_editorconfig_rulers.webp)

---

### 4. Code Review & Navigation Delighters
- **Folder View vs. Solution View Toggle:** One-click toggle in Solution Explorer to view non-solution files (such as `README.md`, Dockerfiles, and `.github/workflows/`).
- **Modern Image Previews:** Hovering over image paths in HTML or C# renders previews, now including modern formats like **WebP**.
- **F12 CSS Navigation:** Pressing F12 on an HTML class attribute navigates directly to the matching CSS, LESS, or Sass rule, with a selector picker if multiple rules apply.
- **Markdown Cross-Linking:** Full "Go to Definition" and preview click support for cross-file markdown links, including fragment `#` anchor URLs.

![Code Review & File Navigation](/dotnetconf2026/archive/02-visual-studio-keynote/screenshots/06_vs_code_review_navigation.webp)

---

## Key Links & Files

| Resource | Path / Link |
|---|---|
| Visual Studio Keynote Summary | [02_visual_studio_summary.md](/dotnetconf2026/archive/02-visual-studio-keynote/summary.md) |
| Complete Raw Transcript | [vs_transcript.txt](/dotnetconf2026/archive/02-visual-studio-keynote/transcript.txt) |
| YouTube Video Stream | [youtube.com/watch?v=Ehbngy2gk5I](https://www.youtube.com/watch?v=Ehbngy2gk5I) |
| Visual Studio Screenshots Gallery | [screenshots/visual_studio/](#screenshots) |
| Main Tracker Index | [README.md](/events/dotnetconf2026) |

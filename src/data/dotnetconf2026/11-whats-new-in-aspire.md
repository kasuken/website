## Executive Summary

In this session, **Maddie Montaquila** and **Damian Edwards** present the comprehensive annual evolution of **Aspire**. Over the past year, Aspire evolved from a .NET-centric orchestrator into a full **agent-first toolchain for composing, running, observing, and deploying distributed applications** across all major programming languages and cloud platforms. 

With monthly active users nearly doubling from ~50,000 to **over 90,000 developers**—driven overwhelmingly by adoption in VS Code, the Aspire CLI, and autonomous coding agents (Claude Code, GitHub Copilot, Codex)—Aspire has expanded to orchestrate polyglot stacks where JavaScript/TypeScript is the #1 orchestrated language, alongside SQL Server, Redis, PostgreSQL, and Azure Storage.

Maddie and Damian demonstrate key features shipped over the year—such as **file-based AppHosts (`apphost.cs`)**, **first-class EF Core migration bundles**, an **in-dashboard web-based terminal emulator**, and **persistent dashboard telemetry**—before unveiling **Aspire 17** (launching next week). Aspire 17 introduces the revolutionary **.NET Project Resource V2 (`Aspire.Hosting.DotNet`)**, which decouples AppHost execution from sub-project compilation, allowing instant dashboard startup, on-demand compilation, and upcoming hot reload capabilities.

### Core Breakthroughs & Architecture Highlights:
1. **The Rebranding & Developer Surge:** Rebranded simply as **Aspire** to reflect its multi-language capabilities. Monthly active developers jumped from ~50k to **~90k**, with massive growth originating from VS Code and CLI/agent entry points.
2. **Polyglot Reality:** Non-.NET hosting integrations are surging: **JavaScript (TypeScript, Node.js, Vite)** is the #1 orchestrated runtime, followed by SQL Server, Redis, PostgreSQL, and Azure Storage.
3. **Multi-File, File-Based AppHosts (`apphost.cs`):** AppHosts can now live directly at the root of a repository above child projects as a single C# file utilizing `#load`/`#include` to modularize deployment, custom commands, and MAUI resources.
4. **Decoupled Deployment Pipeline:** Full support for generating deployment assets and executing deployment pipelines targeting **Azure Container Apps**, **Docker Compose**, **Kubernetes**, and custom targets (such as SSH to remote VMs or AWS).
5. **EF Core Migration Integration:** Co-developed with the EF Core team, Aspire generates standalone EF migration bundles on deployment and surfaces interactive database migration and rollback buttons directly in the dashboard.
6. **Embedded Web Terminal & TUI Host:** A hyper-rich web-based terminal emulator embedded directly into the Aspire Dashboard (engineered by Mitch Denny), allowing interactive CLI and Native AOT single-file C# TUI applications to run in-browser.
7. **Dashboard Session Persistence:** Allows developers to inspect, compare, and contrast telemetry, traces, and metrics from past AppHost runs against the current live session.
8. **Aspire 17 & .NET Project Resource V2:**
   - Retires the `.NET.Sdk.Aspire` MSBuild SDK in favor of standard package `Aspire.Hosting.AppHost` powered by the Aspire CLI.
   - Replaces generic project references (`AddProject<Projects.MyApi>()`) with path-based references (`builder.AddDotNetProject("MyApi")` via `Aspire.Hosting.DotNet`).
   - Slashes AppHost startup latency to zero: the AppHost runs and presents the dashboard immediately without waiting for MSBuild to compile all referenced child projects.
9. **Redesigned Aspire 17 Dashboard:** Complete information architecture overhaul featuring an expanded resource detail drawer, live inline console logs in overview, interactive resource dependency relationship graphs, tags, and pinning.

---

## Detailed Section-by-Section Breakdown

### 1. The Growth of Aspire: Telemetry & Multi-Agent Entry Points

**Presenters:** Maddie Montaquila & Damian Edwards

Maddie and Damian share internal telemetry charting Aspire's growth from November 2025 to November 2026:
- Monthly engaged developers surged from **~50,000 to ~90,000**.
- Traditional Visual Studio usage stabilized while **VS Code and the Aspire CLI** expanded dramatically.
- The surge is heavily fueled by AI coding agents (Claude Code, GitHub Copilot CLI, Codex) utilizing Aspire as a deterministic substrate to coordinate distributed microservices with reliable guardrails.

![Aspire Developer Growth Telemetry](/dotnetconf2026/archive/11-whats-new-in-aspire/screenshots/01_aspire_developer_growth_telemetry.webp)

---

### 2. What Developers Are Orchestrating: Polyglot Hosting

While Aspire is implemented in .NET, its orchestrated workloads are intensely polyglot:
- **Top 5 Integrations:**
  1. **JavaScript / TypeScript (Node.js, Vite, React, Vue)**
  2. **SQL Server**
  3. **Redis**
  4. **PostgreSQL**
  5. **Azure Storage**
- Also heavily orchestrating Go, Python, AWS, GCP, Docker Compose, and Kubernetes.

![Top Hosting Integrations in Aspire](/dotnetconf2026/archive/11-whats-new-in-aspire/screenshots/02_top_hosting_integrations_polyglot.webp)

---

### 3. Aspire Architecture: Compose, Run, Observe, Deploy

Aspire defines a unified four-stage lifecycle for distributed systems:
1. **Compose:** Express microservices, databases, and dependencies in code (C# or TypeScript AppHosts).
2. **Run:** Coordinate local execution with service discovery, proxying, and environment variables.
3. **Observe:** Built-in OpenTelemetry dashboard tracking traces, structured logs, and metrics.
4. **Deploy:** Extensible deployment pipeline translating AppHosts into cloud manifests (Azure, Kubernetes, Docker Compose).

![What is Aspire Today: Layered Architecture](/dotnetconf2026/archive/11-whats-new-in-aspire/screenshots/03_what_is_aspire_today_architecture.webp)

---

### 4. .NET Specific Integrations: Blazor WASM & EF Core Migrations

Aspire continues to bring bespoke integrations for .NET teams:
- **Blazor WebAssembly:** Native standalone orchestration alongside backend APIs.
- **EF Core Migration Integration:** Automatically packages database schema changes into self-contained migration bundles during deployment, while providing interactive migration tools inside the local dashboard.

![EF Core Migrations and Blazor WASM Integration](/dotnetconf2026/archive/11-whats-new-in-aspire/screenshots/04_ef_core_migrations_integration.webp)

---

### 5. File-Based AppHosts (`apphost.cs`) and Polyglot Debugging

Maddie demonstrates the *Aspire Fridays Bingo* application:
- Uses a **file-based AppHost (`apphost.cs`)** sitting at the repository root above all child directories.
- Uses `#load` / `#include` to partition deployment logic, custom commands, and mobile resources into separate `.cs` files without requiring project files (`.csproj`).
- Polyglot debugging attaches seamlessly across C# APIs, Vite frontends, and Go/Python services simultaneously.

![File-Based AppHost Structure in VS Code](/dotnetconf2026/archive/11-whats-new-in-aspire/screenshots/05_file_based_app_host_structure.webp)

---

### 6. Interactive Parameters & User Secrets

Aspire introduces a streamlined interactive parameter onboarding experience:
- When a developer or agent clones a repository missing required credentials (e.g. database passwords, third-party API keys), the Aspire Dashboard displays an interactive modal prompt.
- Credentials are automatically saved to local .NET User Secrets without risk of source code leaks. Dependent resources pause until secrets are resolved.

![Dashboard Interactive Parameter Prompt](/dotnetconf2026/archive/11-whats-new-in-aspire/screenshots/06_dashboard_parameters_user_secrets.webp)

---

### 7. Embedded Web Terminal & Native AOT TUI

To support command-line interfaces and agent operations, Aspire embedded a full-featured web-based terminal emulator directly into the dashboard:
- Engineered by Mitch Denny, this terminal emulator supports rich ANSI sequences and interactive terminal UIs (TUIs).
- Maddie demonstrates running a single-file C# CLI compiled with Native AOT directly inside the web dashboard.

![Embedded Web Terminal Running Native AOT TUI](/dotnetconf2026/archive/11-whats-new-in-aspire/screenshots/07_dashboard_embedded_terminal_tui.webp)

---

### 8. Dashboard Session Persistence

Addressing the #1 historical community request, Aspire now supports **run persistence**:
- A **Live Run** selector in the top-right header allows developers to switch between active and historical execution sessions.
- Developers can inspect traces, errors, and performance differences from previous executions without losing diagnostic context across restarts.

![Dashboard Telemetry Run Persistence](/dotnetconf2026/archive/11-whats-new-in-aspire/screenshots/08_dashboard_telemetry_run_persistence.webp)

---

### 9. Aspire 17 Preview: .NET Project Resource V2

Damian Edwards demonstrates the migration to **Aspire 17** (shipping next week):
- **Deprecating `.NET.Sdk.Aspire`:** Removes the heavy MSBuild SDK reference in favor of `Aspire.Hosting.AppHost` and `Aspire.Hosting.DotNet`.
- **Project Resource V2:** Replaces `builder.AddProject<Projects.MyApi>()` with `builder.AddDotNetProject("src/MyApi")`.
- **Decoupled Startup:** The AppHost launches instantly because it no longer builds child project graphs up front. Aspire compiles child projects lazily on demand and enables granular hot reload.

```csharp
// Before in Aspire 13: Generic project reference with compile-time coupling
var api = builder.AddProject<Projects.BingoBoard_Admin>("boardadmin");

// In Aspire 17: Path-based project resource with lazy compilation
var api = builder.AddDotNetProject("boardadmin", "BingoBoard.Admin");
```

![Aspire 17 Project Resource V2 Migration](/dotnetconf2026/archive/11-whats-new-in-aspire/screenshots/09_aspire17_project_resource_v2_migration.webp)

---

### 10. The Redesigned Aspire 17 Dashboard

Damian launches the new Aspire 17 Dashboard:
- Overhauled layout with responsive widescreen panels.
- Live console logs embedded directly into the resource overview tab.
- In-place interactive dependency relationship visualization showing upstream/downstream connections without switching to the full graph view.
- Tagging, pinning, and rapid filtering across complex multi-service topologies.

![Aspire 17 Redesigned Dashboard UI](/dotnetconf2026/archive/11-whats-new-in-aspire/screenshots/10_aspire17_redesigned_dashboard_ui.webp)

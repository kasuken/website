# Resources source review — 5 December 2026

Reviewed four provider guides, the model chooser, shared index, and generated
Copilot catalog. Dates represent manual source review. Earlier records remain
historical. No account experiment, benchmark, extension synchronization, or
publication occurred. Prices are USD reference rates, subject to provider terms.

## Copilot

- [Current prices](https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing):
  Argon and Carbon now cost $4 input / $0.20 cached / $20 output per million.
  Their November introductory offers ended. Remove the model promotion flags
  and expired catalog `validUntil` fields, retaining old note anchors with
  historical wording. Fusion's 30% discount still ends on 31 December;
  Flash 3.8 and MAI offers retain their separately verified dates.
- [30 November retirement](https://blog.github.com/changelog/2026-11-30-claude-opus-4-8-fast-deprecated-on-november-30-2026/)
  removes Opus 4.8 Fast across Copilot. Exclude it even though a pricing or
  supported-model table still contains a stale row. Keep base Opus 4.8's
  annual-plan exception and Opus 5's authorized refusal fallback distinct.
  The 14/18 December scheduled retirements have not occurred at this snapshot.
- [Server authentication](https://blog.github.com/changelog/2026-12-03-github-copilot-server-to-server-authentication-is-now-generally-available/):
  GA GitHub App installation-token access for Copilot SDK services; usage is
  organization-billed and subject to its policies and budgets.
- [Dependency scans](https://blog.github.com/changelog/2026-12-03-copilot-code-review-dependency-scans/):
  paid-plan public preview, off by default, adds review AI-credit usage.
  The vulnerability scan excludes low severity; license checks use a built-in
  allowed set rather than the enterprise policy. Repository settings override
  organization defaults. These are not compliance guarantees.
- [17 connectors](https://blog.github.com/changelog/2026-12-03-connect-azure-devops-trello-cypress-and-more-to-copilot/):
  public preview, including Azure DevOps/Trello/Cypress. Preserve preview-policy,
  MCP allowlist and external-service prerequisites, separate from app repository
  integration with Azure DevOps.
- [Raw per-model tokens](https://blog.github.com/changelog/2026-12-02-per-model-token-breakdown-in-the-ai-usage-rest-api/):
  six categories in usage REST responses, before rate/discount adjustments.
  Capture generally starts on 1 December; earlier missing data returns zero.
- Rechecked plans, pooled/individual credits, Auto/Fusion eligibility and
  discounts, privacy and model access. No other modeled price changes found.
  New source review advances schema 2 revision to `2026-12-05.1` without
  renaming surviving IDs. Only the retired Fast model ID is removed.

## Claude

- [Lifecycle](https://platform.claude.com/docs/en/about-claude/model-deprecations)
  and [release notes](https://platform.claude.com/docs/en/release-notes/overview):
  Sonnet 4.5 retired on 30 November and direct API requests fail. Remove its
  Standard/Batch rows. Opus 4.8 Fast also ended; remove that row, retaining its
  active Standard model. Preserve the old retirement-note anchor.
- Opus 4.5 remains deprecated until its 22 January 2027 retirement. All other
  modeled token prices, caching, Batch/Fast rules, current lineup, plan prices,
  API-credit eligibility and privacy/Legacy ZDR/EFS qualifications were rechecked.
  Keep partner-platform retirement schedules and commercial arrangements separate.
- Managed Agents on Bedrock is a separate AWS-operated billing surface; this
  guide's direct API rates do not become a Bedrock session quote.

## Antigravity and Gemini API

- [Current access](https://antigravity.google/docs/models/) and
  [Enterprise](https://antigravity.google/docs/enterprise/): Argon and Flash 3.8
  remain Enterprise-only, superseding the earlier blanket removal schedule.
  Remove Sonnet/Opus 4.6 and GPT-OSS rows. Hydrogen remains available to all
  plans. Neon/Carbon/Orchestrator retain paid-Pro, eligible-device-trial,
  Ultra and Enterprise qualifications.
- Current Orchestrator roles add Neon as an executor and remove Argon as a
  planner. [Client notes](https://antigravity.google/docs/changelog) and the
  model guide document CLI 1.5.14+ executor/effort selection with Tab. The same
  model at the same effort in both roles runs directly. Enterprise remains
  fixed Carbon High + Hydrogen High; custom App roles apply to local chats.
- [Gemini API prices](https://aistudio.google.com/docs/pricing): drop expired
  introductory rows. Current Argon/Carbon Standard is $4/$0.20/$20;
  Batch/Flex $2/$0.10/$10; Priority $7.20/$0.36/$36 (input/cache/output per
  million tokens). Neon/Hydrogen prices, API limits and cache rules remain.
  Antigravity client quotas/context and Developer API limits/prices stay separate.

## Codex

- [Model access](https://learn.chatgpt.com/docs/models) and
  [retirement exceptions](https://help.openai.com/en/articles/9624314-model-release-notes):
  GPT-5.6 Sol/Terra left the picker for most users on 2 December; affected chats
  switch on the next message from 23 December to Sol 6.2 / Terra 6.1.
  Daybreak Blue retains Sol, UAE-inference workspaces retain Terra for now.
  Do not apply these Codex changes to their direct API access.
- [Credit rates](https://learn.chatgpt.com/docs/pricing): Sol 5.6's credit
  promotion has ended. Update Standard to 125 input / 12.5 cached / 750 output
  credits per million and derive Fast at 2x. Keep this and Terra's rate-card
  entry with visible retirement/access-exception links rather than asserting
  general availability. Historical usage retains its historical rates.
- [API pricing](https://developers.openai.com/api/docs/pricing) separately changes
  Sol 5.6 list pricing to $5 input/$0.50 cached/$30 output. It is not one of
  the four current API recommendations, so no extra API table is added.
  Eligible Private Inference has a 40% token-rate uplift, separately noted.
- [CLI 0.174.0, 4 December](https://learn.chatgpt.com/docs/changelog) adds
  `codex --cloud`, `codex resume --cloud`, optional `--env`, expanded status,
  and side-by-side diff. Checked the linked
  [Cloud launch](https://github.com/openai/codex/pull/65063) and
  [resume implementation](https://github.com/openai/codex/pull/65033).
  Cloud still needs ChatGPT sign-in and its configured hosted environment.
- Rechecked current coding recommendations, model/context specifications,
  6.2 Ultrafast promotion and plan gates, effort, subscription/API boundary,
  cache retention, long-prompt thresholds and Flex wind-down. No further changes.

## Model chooser

- Rechecked all four linked sources. The dedicated
  [VS Code routing guide](https://code.visualstudio.com/docs/agent-customization/automatic-model-selection#_use-model-routers)
  confirms routers remain off-by-default preview in desktop Copilot-harness
  sessions on VS Code Insiders. Update the source URL from the old, misplaced
  language-models fragment; preserve question/value IDs and recommendation logic.
- Rechecked fixed-model fallback qualifications, Fusion effort/plan boundaries,
  and the [Foundry endpoint integration](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/model-router-agents#github-copilot).
  Source review date advances; no new routing policy or capability is invented.

## Evidence and scope

Ignored source payloads and verification artifacts live under
`.impeccable/review/resources-dec05/`; helper scripts are in `.shots/`.
Keep the established visual system and semantic tables. No new shipping raster,
visual world, seed, or comp is needed. Source dates are not build-clock dates.

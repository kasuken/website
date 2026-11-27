# Provider resource review — 27 November 2026

Scope: all four established provider guides and their shared index/catalog.
Review dates describe this source review, never the build clock. Earlier
research remains historical evidence. No account eligibility experiment,
benchmark, settings change, extension synchronization, or publication occurred.

## GitHub Copilot

- [Supported models](https://docs.github.com/en/copilot/reference/ai-models/supported-models),
  [rates](https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing),
  and [Neon release](https://github.blog/changelog/2026-11-18-gemini-4-neon-in-github-copilot/):
  add Gemini 4 Neon, GA with staged rollout on Pro+, Max, Business, Enterprise.
  USD per million tokens: $3 input, $0.15 cached input, $15 output; no separate
  cache-write price listed. Preserve all surviving public model IDs.
- [Fusion](https://docs.github.com/en/copilot/concepts/models/copilot-fusion)
  now extends the 30% paid-plan model-cost discount through 31 December 2026.
  Confirmed against the fresh page, the optimization tutorial, and GitHub's
  [source reusable](https://github.com/github/docs/blob/main/data/reusables/copilot/fusion-promotional-discount.md).
  Context7 and the first cached HTTP response still said 30 November; they are
  superseded by the fresh primary evidence, not treated as a second offer.
  Change `fusionDiscountUntil` and both review dates; derive the visible date
  from the same data so the guide and schema 2 JSON stay aligned.
- [25 November billing announcement](https://github.blog/changelog/2026-11-25-copilot-code-review-billing-will-default-to-the-organization/):
  from 30 December, unset billing for licensed reviewers defaults to the
  repository organization. Explicit Member/Organization settings stay.
  Accounts lacking AI-credit paid usage, a billable customer, or with a billing
  lock instead stay on Member. The unlicensed-member setting is unchanged.
  This is announced future behavior, not today's default.
- [Team defaults](https://github.blog/changelog/2026-11-18-customize-github-copilot-for-your-team/):
  GA Business/Enterprise team plugins apply to direct members in VS Code,
  app, CLI. No child-team inheritance; policies override defaults and members
  may disable optional plugins where allowed.
- [Eight connectors](https://github.blog/changelog/2026-11-18-connect-supabase-box-calendly-and-more-to-copilot/):
  Box, Buildkite, Calendly, ClickUp, Mixpanel, Supabase, Webflow, Wix. All-plan
  public preview, with organization preview policy, MCP allowlist and any
  service-side prerequisites. Keep the unsure-reader note and existing tables.
- Rechecked model retirement notices, plan prices/credits, Auto's separate
  10% discount, Fusion efforts/pools/client limits, and training/retention.
  No further change to those modeled facts. Antigravity retirements and
  Anthropic EFS do not alter Copilot's own model or retention contracts.

## Claude

- [Model lifecycle](https://platform.claude.com/docs/en/about-claude/model-deprecations)
  and [23 November release](https://platform.claude.com/docs/en/release-notes/overview):
  Opus 4.5 is deprecated, retiring on the direct API on 22 January 2027.
  Move it from active earlier models into All listed models. Generalize the
  deprecated scope label, because Sonnet 4.5 still retires on 30 November.
- [Fast availability](https://platform.claude.com/docs/en/about-claude/pricing):
  Opus 4.8 Fast is removed on 30 November; requests then error. Its Standard
  API remains active. Keep the current pre-removal Fast row with a dated note.
- [Enterprise Frontier Safeguards](https://platform.claude.com/docs/en/manage-claude/enterprise-frontier-safeguards/overview)
  is beta ZDR for eligible organizations, distinct from Legacy ZDR. It requires
  customer-owned cloud storage for encrypted Sealed Safety Data; an
  Anthropic-managed workspace is not EFS. Do not claim that no safety data is
  stored or that every plan/platform gains this arrangement.
- [Migration](https://platform.claude.com/docs/en/models/fable-5-2/migration-guide)
  still calls Fable/Mythos Covered Models requiring 30-day retention under
  Legacy ZDR unless expressly authorized. Preserve this qualification alongside
  the new EFS option; no blanket no-retention claim.
- Rechecked all published direct API model/cache/Fast/Batch prices, prompt
  thresholds, current model lineup, plans, credit claim/expiry/cap rules,
  Claude Code billing and privacy choices. No token/seat price changes found.
  App release notes were checked; unrelated app features are outside this
  model-and-plan reference, rather than expanding it into a full changelog.

## Antigravity and Gemini API

- [Current model picker](https://antigravity.google/docs/models/) is the access
  authority, ahead of older launch defaults. Add Neon; Carbon now supports
  paid Pro and eligible premium-device trials. Hydrogen reaches every plan
  and is the default for Free/Plus/standard Pro trials. Neon is the default
  for new eligible conversations without an existing selection. Current
  adjustable Gemini picker default is Medium; Neon/Hydrogen add Extra/xhigh.
- [Orchestrator](https://antigravity.google/docs/models/#orchestrator): one
  selector now replaces the two fixed variant rows. Pro/Ultra App local
  conversations can choose Neon/Carbon/Argon/Opus 5.5 planners and
  Hydrogen/Sonnet 5.5 executors, subject to access and thinking settings.
  CLI offers Neon/Carbon/Argon planners with Hydrogen. It coordinates one
  conversation and is distinct from parallel subagents.
- [Enterprise](https://antigravity.google/docs/enterprise/): Orchestrator is
  now supported only with Carbon High + Hydrogen High when both are available.
  No Enterprise custom roles or thinking controls. Preserve Claude opt-in and
  consumption billing qualifications.
- The current picker schedules Argon, Flash 3.8, Sonnet 4.6, Opus 4.6 and
  GPT-OSS-120b removal on 30 November. Retain and label all five until then.
  This supersedes the 18 November schedule in the historical review; it is not
  an API-wide model retirement. Preserve the old removal and Argon anchors.
- [Neon launch](https://antigravity.google/blog/gemini-4-neon-in-google-antigravity)
  lists App/CLI/IDE extensions. Remove the obsolete blanket claim that Argon
  is unavailable in the standalone IDE; current setup documentation shows it.
  Check the actual client's picker rather than promise universal parity.
- [Antigravity Neon limit](https://antigravity.google/docs/models/#gemini-4-neon)
  is up to 512K context. [Direct API Neon](https://aistudio.google.com/docs/models/gemini-4-neon)
  has a shared 1,048,576-token window, a 65,536 default output limit, and long
  decode subject to the shared window. Do not import API maxima into the client.
- [Developer API rates](https://aistudio.google.com/docs/pricing): Neon paid
  Standard $3/$0.15/$15 per million input/cache/output tokens, no API free tier.
  Hydrogen remains $1.50/$0.075/$7.50 and has an API free tier. Argon/Carbon
  introductory and 1 December prices remain unchanged, including Batch/Flex/
  Priority. Antigravity plan credits follow separate Enterprise consumption rates.
- [App 2.35.2, 25 November](https://antigravity.google/docs/changelog): the
  picker stays interactive mid-turn; current work continues on the old model
  until the turn ends or is cancelled. Preserve workload-based quota caveats,
  personal/Workspace account boundaries, trial exceptions, and overage controls.

## Codex

- Rechecked [models](https://learn.chatgpt.com/docs/models),
  [credits/plans](https://learn.chatgpt.com/docs/pricing),
  [speed](https://learn.chatgpt.com/docs/agent-configuration/speed),
  [workspace availability](https://learn.chatgpt.com/docs/enterprise/workspace-model-availability),
  [API pricing](https://developers.openai.com/api/docs/pricing), all current
  model specifications, authentication, workflows, effort and CLI guidance.
  The four coding recommendations, 24 credit rows, 32 API rows, plan prices,
  thresholds, cache retention, and 6.2 Ultrafast promotion remain unchanged.
- [Flex wind-down](https://developers.openai.com/api/docs/guides/flex-processing):
  beta is ending, remains usable on listed models, no confirmed retirement
  date, and no new model support. Keep Terra/Luna Flex rows; do not add GPT-6.2.
  Eligible Responses background 2h/8h completion windows discount Standard
  token prices by 30%/40%; these are separate from Codex speed controls.
- GPT-5.6 Sol's credit source still publishes the rates in the table but only
  guarantees its promotional period through at least 21 November. The date is
  now past. Explain that limitation rather than infer renewal or invent prices.
- [24 November CLI 0.172.0](https://learn.chatgpt.com/docs/changelog): supported
  slash-command argument completion and restored saved permissions/workspace
  on `codex exec resume`. Checked the linked implementation
  [completion PR](https://github.com/openai/codex/pull/62343) and
  [resume PR](https://github.com/openai/codex/pull/62194). The app's 23 November
  CSV preview/source switch is separately qualified by client release.

## Maintenance boundary

Source payloads, comparison scripts, and captures live in ignored
`.impeccable/review/resources-nov27/` and `.shots/`. They are evidence, not
shipping raster assets. Preserve DESIGN.md and pre-existing absent sidecar.
No new visual identity or approval flow is needed for this ordinary extension.
Preserve concurrent model-chooser work and unrelated `.claude/launch.json`.

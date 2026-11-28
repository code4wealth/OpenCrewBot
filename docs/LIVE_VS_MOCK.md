# LIVE_VS_MOCK.md — honest status (updated 2026-11-28)

Rule: nothing is labelled LIVE unless a real external API was called in this environment. Mock output is tagged `MOCK-MODEL` in every demo file header and in the UI.

| Feature | Status | Evidence |
|---|---|---|
| Model calls | **MOCK-MODEL** (no LLM key in `.env`); code paths for Nebius/Anthropic/Google/OpenAI/OpenAI-compatible/local are real and provider-tested | `tests/model-router.test.ts`, `tests/model-fallback.test.ts` |
| Web search | **LIVE** (keyless): real DuckDuckGo/Wikipedia HTTP calls; `WEB: REAL` in demo files | `demos/D1-market-intelligence/run.json` (research output contains real wikipedia URLs) |
| Web fetch | **LIVE**: real HTTP GET + text extraction, any URL | `tests/web-fetch.test.ts` |
| GitHub | **LIVE**: real api.github.com reads (public repo; `GITHUB_TOKEN` enables more) | `demos/D4-github-review/repo-live.json`; `tests/integrations.test.ts` |
| Notion / Slack | **NOT_CONFIGURED** (real REST clients; need `NOTION_TOKEN` / `SLACK_BOT_TOKEN`) | `src/lib/server/integrations.ts`; write tools classified ask-first |
| MCP | **LIVE** client code (any URL+token server; verified pattern from baseline against DeepWiki's public server); no server configured in this run | `src/lib/server/mcp-servers.ts` |
| Composio apps (incl. Gmail) | **NOT_CONFIGURED** without `COMPOSIO_API_KEY` — Gmail therefore **MOCK/absent**, honestly labelled in the Integrations page | `/api/integrations` |
| Task engine / Chief of Staff / scheduler / approvals / audit / memory | **LIVE local components** (SQLite + Markdown, no external service) | `/demos`, `tests/*` (76 passing) |
| Browser (Browserbase) | **NOT_CONFIGURED** (real integration, needs key) | baseline code unchanged |
| Spreadsheet analysis | **LIVE computation over synthetic sample data** (data disclosed as synthetic) | `demos/D3-sales-analysis/*` |

**What a key buys:** an LLM key flips MODE to LIVE (real planning + real agent text); `TAVILY_API_KEY` upgrades search; `NOTION_TOKEN`/`SLACK_BOT_TOKEN` turn those integrations LIVE (writes still ask); `COMPOSIO_API_KEY` enables Gmail + 1000 apps.

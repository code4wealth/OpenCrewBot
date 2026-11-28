# LIVE_VS_MOCK.md — honest status of every capability

Rule: anything not proven against a real external API is labelled MOCK. Mock outputs are tagged `[MOCK]` in the UI and saved demo files. This file is updated as modules land.

| Capability | Status | Notes |
|---|---|---|
| Model calls (Nebius Token Factory) | LIVE with key; else `[MOCK]` model | `MOCK_MODE=true` forces mock even with keys |
| Model calls (OpenAI-compatible / Anthropic / local) | not configured yet | Module J |
| Web search / read / crawl (Tavily) | LIVE with `TAVILY_API_KEY`; unavailable without key | real HTTP calls |
| Cloud browser (Browserbase) | LIVE with `BROWSERBASE_API_KEY` | real CDP sessions |
| Composio connected apps | LIVE with `COMPOSIO_API_KEY` (not verified this fork yet) | OAuth via Composio |
| MCP servers | LIVE (any URL+token) | real MCP over HTTP |
| GitHub integration | pending (Module H) | target: real REST with `GITHUB_TOKEN` |
| Notion integration | pending (Module H) | target: real API with `NOTION_TOKEN` |
| Slack integration | pending (Module H) | target: real chat.postMessage with `SLACK_BOT_TOKEN` |
| Gmail | MOCK | allowed by PRD; labelled |
| Spreadsheet analysis tool | pending (Module F) | local computation, no external API |
| Memory files | LIVE (local files, no external service) | restart-safe |
| Task engine / orchestrator | internal, no external API | restart-safe |
| Scheduler | internal | restart-safe |

Environment used for verification: Windows 10.0.26300 (win32), Node 24.11.0, pnpm 11.21.0, Python 3.14.10 available for data analysis tooling.

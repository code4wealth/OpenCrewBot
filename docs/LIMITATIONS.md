# LIMITATIONS.md — honest gaps (2026-11-28)

1. **Model runs are MOCK-MODEL in this environment** — no LLM key was available, so planner + agent text come from the scripted mock model. The real provider paths are implemented and unit-tested (fallback chain, provider resolution) but unproven against a paid API here. What a key changes: real plans, real synthesis, real citations in prose.
2. **Notion / Slack unproven** — real REST clients exist and are classified ask-first, but no tokens were configured, so no live call was made. MCP works but no server was configured in the final demo run (client verified in baseline).
3. **DuckDuckGo search is brittle** — it often serves a bot challenge; the tool then falls back to Wikipedia's API. With `TAVILY_API_KEY` search quality jumps; without it, queries longer than ~8 words are shortened (first 8 words) and results can be shallow.
4. **Keyless web evidence is shallow** — mock agents echo raw tool results; synthesis (real comparison tables written by the model) needs a live LLM.
5. **No hard cost cap** — usage is tracked and displayed, but a run-level budget ceiling is not enforced in the engine (room budgets are).
6. **Single-process assumption** — in-memory runtimes/sessions/executor are `globalThis`-cached (per baseline design); fine locally, not multi-instance.
7. **Room runs don't resume mid-queue after a crash** — chat room hand-offs restart from the transcript; only orchestrated runs (task engine) recover. Baseline behaviour, documented.
8. **Windows-first** — developed on Windows; the baseline targets macOS/Linux. Path handling uses `node:path` throughout, but Windows was the only verified OS.
9. **No auth** — loopback-only, per baseline. Not exposed to networks as-is.
10. **Mock planner is keyword-based** — in mock mode plans come from a deterministic heuristic (labelled `[MOCK]`), so unusual phrasings may produce generic plans until a real key is set.

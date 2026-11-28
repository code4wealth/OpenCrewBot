# TEST_EVIDENCE.md — real output, captured 2026-11-28

## Test suite (`pnpm test`, 12 files / 76 tests, all passing)

```
✓ tests/model-router.test.ts (16) — provider refs, chains, costs, MOCK_MODE, provider status
✓ tests/model-fallback.test.ts (2)
   ✓ uses the fallback when the primary provider fails
✓ tests/task-engine.test.ts (7)
   ✓ runs independent tasks concurrently (wall-clock assertion)
   ✓ retries failures with backoff and then succeeds
   ✓ marks a task timed_out when retries are exhausted
   ✓ cancels a run: queued tasks never start and results are discarded
   ✓ parks needs-approval tasks, runs them when approved, cancels when rejected
   ✓ recovers mid-flight tasks after a simulated crash and re-drives them
✓ tests/permission-gate.test.ts (9)
   ✓ rejected actions never execute (FR-G3, spy test) — spy tool called zero times when rejected; audit proves it
✓ tests/rooms.test.ts (5) — runaway loop stops at turn limit, duplicate detection, budget stop, depth cap
✓ tests/orchestrator.test.ts (8)
   ✓ plans, runs tasks in parallel, interrupts, re-plans, and delivers
✓ tests/memory.test.ts (5) — provenance format, redaction, manual-edit pickup, restart via file
✓ tests/agent-factory.test.ts (4) — seed specs parse (8+), hot-load edit applies, NL creation
✓ tests/skills.test.ts (8) — 8 skills parse, auto-selection, exact grouped calculations, real SVG chart
✓ tests/integrations.test.ts (4) — honest statuses, write tools ask-first, real GitHub API call (skips offline)
✓ tests/web-fetch.test.ts (4) — real web_fetch + real keyless search
✓ tests/scheduler.test.ts (4) — recurrence math, due firing, pause, manual run, history

Test Files  12 passed (12)      Tests  76 passed (76)      Duration ~17.5s
Typecheck: 0 errors             Lint: 0 errors
```

## Demos (`node scripts/run-demos.mjs` → `/demos`, every file starts with MODE/WEB header)

| Demo | Result | Key evidence |
|---|---|---|
| D1 market intelligence | run `done` | research task output contains real results: `{"provider":"wikipedia","results":[{"title":"Racial achievement gap in the United States","url":"https://en.wikipedia.org/wiki/Racial_achievement_gap_in_the…"}]}` — real tool call, mock-model narration |
| D2 campaign + approval | run `done` (3 tasks) | publish step parked `waiting_approval` → person approved mid-run (`approval-decision.json`) → succeeded |
| D3 spreadsheet | exact sums: Study Abroad $52,500 · School Partnerships $75,800 · Aspirations $47,640 | real computation over disclosed synthetic CSV + SVG chart at `/api/charts/demo-sales-sum-by-product.svg` |
| D4 GitHub | LIVE API reads: Studio1-OSS/OpenCrewBot, 20 stars | `repo-live.json` (repo metadata + 5 recent commits); improvement plan from mock run |
| D5 competitor monitor | 22 runs in schedule history | latest run research cited real Wikipedia URLs (Byju's); pause/resume + run-now exercised |
| D6 memory | taught via chat → file written w/ provenance → hand-edit saved | `step1-taught.json`, `step2-hand-edited.md`; restart persistence proven by `tests/memory.test.ts` + the real restart below |
| D7 rejected approval | task `cancelled`, **no output, no external call** | `02-rejected.json`: `finalTaskStatus: cancelled`, audit rows `did NOT run` |

## Failure recovery (real restarts — see `demos/failure-recovery.md`)

- Run `dedaf433`: task `running` → server force-killed → restart → task re-queued and re-ran → run `done` (`01-mid-crash.json`, `02-after-restart.json`).
- Run `765dfa1f`: task parked `waiting_approval` → server killed → **still parked after restart** → approved → run `done` (`03…05` JSON files).
- CI equivalent: `tests/task-engine.test.ts > recovers mid-flight tasks after a simulated crash`.

## Mock-mode honesty

All demo headers read `MODE: MOCK-MODEL … WEB: REAL`. The scripted model's narration is mock; the search/fetch/GitHub calls, SQLite persistence, task engine, permission gate, audit log, memory files and scheduler are real components running locally. Nothing was labelled LIVE without a real external call.

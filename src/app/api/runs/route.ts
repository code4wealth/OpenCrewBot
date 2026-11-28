import { body, handle } from "@/lib/server/http";
import { InputError } from "@/lib/server/errors";
import { driveRun, listRuns } from "@/lib/server/tasks";

export async function GET() {
  return handle(async () => ({ runs: await listRuns() }));
}

/** Force a re-drive of a run (e.g. resume after interruption). */
export async function POST(request: Request) {
  return handle(async () => {
    const { runId } = await body<{ runId?: string }>(request);
    if (!runId) throw new InputError("runId is required.");
    return { run: await driveRun(runId) };
  });
}

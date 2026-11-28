import { handle } from "@/lib/server/http";
import { listUploads } from "@/lib/server/analyze";

export async function GET() {
  return handle(async () => ({ files: listUploads() }));
}

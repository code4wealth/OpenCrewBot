import { handle } from "@/lib/server/http";
import { integrationStatuses } from "@/lib/server/integrations";
import { listServers } from "@/lib/server/mcp-servers";
import { keys } from "@/lib/server/config";

/** Integration Manager status: every integration and whether it is LIVE
 * (real API calls), NOT_CONFIGURED (real code, missing token) or MOCK. */
export async function GET() {
  return handle(async () => ({
    integrations: integrationStatuses(),
    mcpServers: await listServers(),
    keys: {
      nebius: keys.nebius(),
      tavily: keys.tavily(),
      browserbase: keys.browserbase(),
      jev: keys.jev(),
      composio: keys.composio(),
    },
  }));
}

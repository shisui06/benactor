import { createMiddleware } from "hono/factory";
import { createAuthAgent } from "../lib/authAgent.js";
import env from "../../../env.js";
import { V1Bindings } from "../createApp.js";

const authAgent = createAuthAgent(
  env.SUPABASE_URL,
  env.SUPABASE_SERVICE_ROLE,
  "auth-actions",
);
export const authAgentMiddleware = createMiddleware<V1Bindings>(
  async (c, next) => {
    // -- Serve authAgent
    c.set("authAgent", authAgent);
    await next();
  },
);

import { createMiddleware } from "hono/factory";
import { createAuthAgent } from "../lib/authAgent.js";
import env from "../../../env.js";
import { createSignAgent } from "../lib/signedAgent.js";
import { V1Bindings } from "../createApp.js";

const signedAgent = createSignAgent(env.SUPABASE_URL, "signed-Agent");

export const signedAgentMiddleware = createMiddleware<V1Bindings>(
  async (c, next) => {
    // -- Serve signedAgent
    c.set("signedAgent", signedAgent);
    await next();
  },
);

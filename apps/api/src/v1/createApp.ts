import { Env, Hono } from "hono";
import { AuthAgent, AuthUserVariable } from "./lib/authAgent";
import { SignedAgent } from "./lib/signedAgent";
export interface V1Bindings extends Env {
  Variables: {
    authAgent?: AuthAgent;
    signedAgent?: SignedAgent;
    user?: AuthUserVariable;
  };
}

export function createV1Router() {
  return new Hono<V1Bindings>({
    strict: false,
  });
}

export default function createV1App() {
  const v1 = createV1Router();
  return v1;
}

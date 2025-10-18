import { expand } from "dotenv-expand";
import { config } from "dotenv";
import {
  type DatabaseEnv,
  type DatabaseEnvError,
  DatabaseEnvSchema,
} from "./src/env.schema";

expand(config());

let env: DatabaseEnv;
try {
  env = DatabaseEnvSchema.parse(process.env);
  console.log("✔️ GLOBAL .env LOADED", env.DATABASE_HOST, env.ENV);
} catch (e) {
  const error = e as DatabaseEnvError;
  console.error(`❌ Invalid database environment variables:`);
  console.error(error.flatten().fieldErrors);
  process.exit(1);
}

export default env;

import type { Config } from "drizzle-kit";

import env from "./env.studio.dev";

export default {
  schema: "./src/schemas/ex_schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: env.DATABASE_URL,
  },
} satisfies Config;

import { Hono } from "hono";
import { serve } from "@hono/node-server";
import { cors } from "hono/cors";
import { db } from "@packages/database/db";
import v1 from "./v1";

const corsSettings = {
  origin: ['http://www.localhost:3000'],
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowHeaders: ['Content-Type', 'Authorization'],
  credentials: true, // If using cookies or Authorization headers
};

export const app = new Hono().use("*", cors(corsSettings)).route("/", v1);

const port = 3001;
console.log(`Server is running on http://localhost:${port}`);

serve({
  fetch: app.fetch,
  port,
});

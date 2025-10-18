// index.ts

import { logger } from "hono/logger";
import createV1App from "./createApp";
import { authRoute } from "./routes/auth.route";
import userRoute from "./routes/users.route";
import { organisationRoute } from "./routes/organisation.route";

// @ROUTE /v1/..
const v1 = createV1App()
  .basePath("/v1")
  .use(logger())
  .route("/auth", authRoute)
  .route("/users", userRoute)
  .route("/organisations", organisationRoute)

export default v1;

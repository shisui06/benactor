import { zValidator } from "@hono/zod-validator";
import { Status } from "../../utils/statusCode";
import createV1App from "../createApp";
import {
  AuthRequestPassword,
  authResponseFailed,
  authResponseSucess,
} from "../lib/authAgent";
import { authAgentMiddleware } from "../middleware/authAgent.middleware";
import { zodValidatorError } from "../../utils/zodValidatorError";
import { signedAgentMiddleware } from "../middleware/signedAgent.middleware";
import db from "@packages/database/db";
import { userDetails, users } from "@packages/database/schemas";
import { eq } from "drizzle-orm";
import { selectById } from "../../requests/general";

export const authRoute = createV1App()
  .use(authAgentMiddleware)
  .use(signedAgentMiddleware)
  .post(
    "/signin",
    zValidator("json", AuthRequestPassword, zodValidatorError),
    //-- Pull user from db + sign it
    async (c) => {
      const signInRequest = c.req.valid("json");
      if (c.var.authAgent) {
        //-- get auth-session tokens
        const result = await c.var.authAgent.signIn(signInRequest);
        if (!result.error) {
          await c.var.authAgent.setRefreshToken(c, result.data.session.refresh_token);
          //-- auth-session logged-in
          const user = await db.select().from(users).where(eq(users.auth_id, result.data.user.id)).innerJoin(userDetails, eq(userDetails.id, users.detail_id)).limit(1)
          
          if(!user[0]){
            return c.json(authResponseFailed(result.error), Status.UNAUTHORIZED);
          }

          return c.json(authResponseSucess(result, { ...user[0].users, user_details: user[0].user_details }), Status.OK);
        } else {
          //-- auth-sesion failed
          return c.json(authResponseFailed(result.error), Status.UNAUTHORIZED);
        }
      } else {
        return c.json(null, Status.UNAUTHORIZED);
      }
    },
  )
  .get("/signout", async (c) => {
    const result = await c.var.authAgent?.signOut(c);
    //!! Signout also clear the organisation cookie
    if (!result?.error) {
      return c.json(
        {
          error: null,
        },
        Status.OK,
      );
    } else {
      return c.json(authResponseFailed(result.error), Status.UNAUTHORIZED);
    }
  })
  .get("/refresh", async (c) => {
    const result = await c.var.authAgent?.refresh(c);
    if (result && result.data.session && result.data.user){
      return c.json(result, Status.OK);
    }
    else if (result && result.error){
      return c.json(authResponseFailed(result.error), Status.UNAUTHORIZED);
    }
    else {
      return c.json(null, Status.UNAUTHORIZED);
    }
  })
  .get("/fake-refresh/:id",zValidator('param', selectById), async (c) => {
    const { id } = c.req.valid('param')
    const user = await db.select().from(users).where(eq(users.id, id)).innerJoin(userDetails, eq(userDetails.id, users.detail_id)).limit(1)
    
    if(user[0]){
      return c.json({user_details: user[0].user_details}, Status.OK);
    }
    else {
      return c.json(null, Status.UNAUTHORIZED);
    }
  })

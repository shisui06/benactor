import {
  AuthError,
  AuthResponse,
  AuthTokenResponsePassword,
  createClient,
  type SupabaseClient,
  type User,
} from "@supabase/supabase-js";
import type { SupabaseAuthClient } from "@supabase/supabase-js/dist/module/lib/SupabaseAuthClient.js";
import type { Context } from "hono";
import { setCookie, deleteCookie, getCookie } from "hono/cookie";
import { z } from "zod";
import { UserWithDetails } from "../../requests/user";

//# AUTH-AGENT - REQUESTS
export const AuthRequestPassword = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  remember: z.boolean().optional(),
  option: z
    .object({
      channel: z.string().optional(),
      emailRedirectTo: z.string().optional(),
      data: z.any(),
    })
    .optional(),
});
export type AuthRequestType = z.infer<typeof AuthRequestPassword>;
//# AUTH-AGENT - RESPONSES

export type AuthResponseSuccess = {
  auth: {
    access_token: string;
    expireAt: number | undefined;
    user: AuthUserVariable;
    error: null;
  };
  data: UserWithDetails | null;
};

export type AuthResponseFailed = {
  auth: {
    access_token: null;
    expireAt: null;
    user: null;
    error: string;
  };
  data: null;
};

export const authResponseFailed = (error: AuthError | null): AuthResponseFailed => {
  return {
    auth: {
      access_token: null,
      expireAt: null,
      user: null,
      error: error ? `${error.status}:${error.name}` : null,
    } 
  } as AuthResponseFailed
};

export function authResponseSucess(res: AuthResponse | AuthTokenResponsePassword, data?: UserWithDetails) {
  return {
    auth: {
      access_token: res.data.session?.access_token,
      expireAt: res.data.session?.expires_at,
      user: res.data.session?.user,
      error: null
    },
    data: data ? {
      ...data
    } : null
  } as AuthResponseSuccess
}

export type AuthUserVariable = User;

export class AuthAgent {
  #client: SupabaseClient;
  #refreshTokenCookieName: string;
  #entrypoint: string;
  auth: SupabaseAuthClient;

  constructor(URL: string, SERVICE_ROLE: string, entrypoint: string) {
    this.#refreshTokenCookieName = "refresh_token";
    this.#entrypoint = entrypoint;
    this.#client = createClient(URL, SERVICE_ROLE);
    this.auth = this.#client.auth;
  }

  // Private refresh token
  setRefreshToken(c: Context, refresh_token: string) {
    setCookie(c, this.#refreshTokenCookieName, refresh_token, {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
      path: '/',
    })
  }

  getRefreshToken(c: Context) {
    return getCookie(c, this.#refreshTokenCookieName)
  }

  // Func
  async signUp(req: AuthRequestType) {
    return await this.auth.signUp(req);
  }

  async signIn(req: AuthRequestType) {
    return await this.auth.signInWithPassword(req);
  }

  async signOut(c: Context) {
    const res = await this.auth.signOut();
    deleteCookie(c, this.#refreshTokenCookieName);
    return res;
  };

  async refresh(c: Context) {
    const refresh_token = this.getRefreshToken(c);
    if (!refresh_token) {
      return {
        data: {
          user: null,
          session: null
        },
        error: null
      } as AuthResponse
    }

    const { data, error} = await this.auth.refreshSession({refresh_token})

    if (error || !data || !data.session) {
      return {
        data: {
          user: null,
          session: null
        },
        error: error
      } as AuthResponse
    }

    this.setRefreshToken(c,data.session.refresh_token);
    return {
      data: {
        user: data.session.user,
        session: data.session
      },
      error: null
    } as AuthResponse
  }

  isConnected() {
    return !!this.#client;
  }
}

export const createAuthAgent = (
  URL: string,
  SERVICE_ROLE: string,
  entrypoint: string,
) => {
  const authAgent = new AuthAgent(URL, SERVICE_ROLE, entrypoint);
  console.log(authAgent.isConnected(), entrypoint);
  return authAgent;
};

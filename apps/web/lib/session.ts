import "server-only";
import { SignJWT, jwtVerify } from 'jose'
import { AuthResponseSuccess } from "../../api/src/v1/lib/authAgent";
import { cookies } from "next/headers";
import { apiClient } from "./apiClients";
import { redirect } from "next/navigation";

// eslint-disable-next-line turbo/no-undeclared-env-vars -- No chache
const encodedKey = new TextEncoder().encode(process.env.SESSION_SECRET);

export async function encrypt(payload: AuthResponseSuccess) {
    return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('1h')
    .sign(encodedKey);
}

export async function decrypt(session: string | undefined = '') {
    try {
        const { payload } = await jwtVerify(session, encodedKey, {
            algorithms: ['HS256'],
        })
        return payload as AuthResponseSuccess;
    }catch (e) {
        // Verifying the token failed
        return undefined;
    }
}

export async function createSession(authResponse: AuthResponseSuccess){
  'use server'
  const expireAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7); //! TODO: use supabase provided expireAt
    const encrypted = await encrypt(authResponse);
    const cookieStore = (await cookies())
    console.log('create session')
    cookieStore.set('session', encrypted , {
        httpOnly: true,
        secure: true,
        expires: expireAt,
        sameSite: 'strict',
        path: '/',
    })
}

// TODO: delete session
export async function deleteSession() {
  'use server'
    console.log('delete session');
    const cookieStore = await cookies()
    cookieStore.delete('session')
    await apiClient.v1.auth.signout.$get()
    redirect('/')
}
 
export async function updateSession() {
  'use server'
  const cookieStore = await cookies()
  const session = cookieStore.get('session')?.value
  const payload = await decrypt(session)
 
  if (!session || !payload) {
    return null
  }
 

  // Fake revalidation (not secured)
  const authResponse = await apiClient.v1.auth["fake-refresh"][":id"].$get({
    param:{
      id: payload.data?.id ?? ''
    }
  }).then(async (res) => await res.json())

  if(authResponse && authResponse.user_details && payload.data && payload.data.user_details){
    const newPayload = {
      auth: {...payload.auth},
      data: {...payload.data,
        user_details: authResponse.user_details
      }
    }
    
    await createSession(newPayload)
  }

  // Revalidate with refresh token
  /* const authResponse = await apiClient.v1.auth.refresh.$get().then(async (res) => await res.json()) as AuthResponseSuccess


  console.log(authResponse)

  if (authResponse && authResponse.auth && authResponse.auth.user){
    console.log('create session')
    await createSession(authResponse)
  } else {
    console.log('delete session')
    // deleteSession()
  } */
}

export const getSessionUser = async () => {
  'use server'
  const session = (await cookies()).get('session')?.value
  const payload = await decrypt(session)
  if (!session || !payload) {
    return null
  }
  return payload
}

// TODO: check session
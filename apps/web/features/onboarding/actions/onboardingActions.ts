"use server";
import { z } from "zod";
import { apiClient } from "@/lib/apiClients";
import { AuthRequestPassword, AuthResponseSuccess } from "../../../../api/src/v1/lib/authAgent";
import { cookies } from "next/headers";
import { createSession } from "@/lib/session";
import { redirect } from "next/navigation";

export async function loginActions(values: z.infer<typeof AuthRequestPassword>) {
  const res = await apiClient.v1.auth.signin.$post({
    json: values
  }).then(async (res) => await res.json()) as AuthResponseSuccess
  await createSession(res)
  if(res.auth.user){
    redirect('/user/profile')
  }
  return res
}

export async function iAmActions() {
  return (await cookies()).get('iAm')
}

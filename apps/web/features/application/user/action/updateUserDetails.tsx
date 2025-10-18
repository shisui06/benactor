'use server'

import { apiClient } from "@/lib/apiClients";
import { userUpdateDetailsSchema } from "../../../../../api/src/requests/user";
import { z } from "zod";
import { getSessionUser, updateSession } from "@/lib/session";

export async function updateUserAction(values: z.infer<typeof userUpdateDetailsSchema>) {
    const profile = await getSessionUser()
    if(profile?.data?.id && profile?.auth.user) {
        console.log(profile.data.id)
        const res = await apiClient.v1.users[':id'].$put({
            param: {
                id: profile.data.id
            },
            json: {
                details: values
            }
        }).then(async (res) => await res.json())
        console.log(res, '__result')
        if(res.message === 'success'){
            await updateSession()
        }
    }
    else{
        return null
    }
}
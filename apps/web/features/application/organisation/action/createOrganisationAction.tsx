'use server'

import { apiClient } from "@/lib/apiClients";
import { z } from "zod";
import { getSessionUser } from "@/lib/session";
import { organisationCreateSchema } from "../../../../../api/src/requests/organisation";
import { redirect } from "next/navigation";

export async function createOrganisationAction(values: z.infer<typeof organisationCreateSchema>) {
    const profile = await getSessionUser()
    if(profile?.data?.id && profile?.auth.user) {
        const res = await apiClient.v1.organisations.$post({
            json: {
                user_id: profile.data.id,
                ...values
            }
        }).then(async (res) => res.status === 200 ? await res.json() : null)
        if(res){
            redirect('/organisation/profile')
        }
        else{
            return { error: 'Organisation creation failed' }
        }
    }
    else{
        return null
    }
}
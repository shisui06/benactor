'use client'

import { zodResolver } from "@hookform/resolvers/zod"

import {
    Form,
} from "@workspace/ui/components/form";
import { userCreateSchema } from "../../../../api/src/requests/user";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { AutomaticFields } from "@/components/form/automaticFields";
import { apiClient } from "@/lib/apiClients";
import { redirect } from "next/navigation";

export function CreateUserForm() {
    // 1. Define a form with Zod Schema
    const form = useForm<z.infer<typeof userCreateSchema>>({
        resolver: zodResolver(userCreateSchema),
        defaultValues: {
          email: "",
          password: "",
          confirmPassword: "",
          first_name: "",
          last_name: "",
        },
        mode: "onChange",
      })
     
      // 2. Define a submit handler.
      async function onSubmit(values: z.infer<typeof userCreateSchema>) {
        const result = await apiClient.v1.users.$post({
          json: values
        });
        console.log(result, '__result');
        if(result.status === 200){
          redirect('/user/profile')
        }
      }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-2">
              <AutomaticFields sections={[
                {fields: [{name: "email", required: true}, {name: "password", type: "password",required: true}, {name: "confirmPassword", title: "Confirm Password", type: "password",required: true}]},
                {fields: [{name: "first_name", title: "First Name", append: {name: "last_name", title: "Last Name"}}]},
              ]} />
            </form>
        </Form>
    )
}

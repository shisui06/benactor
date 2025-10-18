'use client'

import { zodResolver } from "@hookform/resolvers/zod"

import {
    Form,
} from "@workspace/ui/components/form";
import { userUpdateDetailsSchema } from "../../../../../api/src/requests/user";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { AutomaticFields } from "@/components/form/automaticFields";
import { updateUserAction } from "../action/updateUserDetails";

export function UpdateUserForm() {
    // 1. Define a form with Zod Schema
    const form = useForm<z.infer<typeof userUpdateDetailsSchema>>({
        resolver: zodResolver(userUpdateDetailsSchema),
        defaultValues: {
          first_name: '',
          last_name: '',
          location: '',
        },
        mode: "onChange",
      })
     
    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(updateUserAction)} className="flex flex-col gap-2">
              <AutomaticFields sections={[
                {fields: [
                  {name: "first_name", title: "First Name", append: {name: "last_name", title: "Last Name"}},
                  {name: "location", title: "Location"},
                ]},
              ]} />
            </form>
        </Form>
    )
}

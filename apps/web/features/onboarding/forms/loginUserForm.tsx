'use client'

import { zodResolver } from "@hookform/resolvers/zod"

import {
    Form,
} from "@workspace/ui/components/form";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { AutomaticFields } from "@/components/form/automaticFields";
import { AuthRequestPassword } from "../../../../api/src/v1/lib/authAgent";
import { loginActions } from "../actions/onboardingActions";

export function LoginUserForm() {
    const form = useForm<z.infer<typeof AuthRequestPassword>>({
        resolver: zodResolver(AuthRequestPassword),
        defaultValues: {
          email: "",
          password: "",
          remember: false,
        },
        mode: "onChange",
      })
    

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(loginActions)} className="flex flex-col gap-2">
              <AutomaticFields sections={[
                {fields: [{name: "email"}, {name: "password", type: "password"}, {name: "remember", title: "Remember me", type: "checkbox", append: {name: "forgotten", title: "Forgotten password", type: "link", value: "https://www.google.com"}}]},
              ]} />
            </form>
        </Form>
    )
}

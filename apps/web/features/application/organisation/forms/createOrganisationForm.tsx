
'use client'

// /Users/levi/Desktop/project-integrateur/apps/web/features/organisation/forms/createOrganisationForm.tsx
import { zodResolver } from "@hookform/resolvers/zod"
import { Form } from "@workspace/ui/components/form";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { AutomaticFields } from "@/components/form/automaticFields";
import { createOrganisationAction } from "../action/createOrganisationAction";
import { organisationCreateSchema } from "../../../../../api/src/requests/organisation";
import { useRef } from "react";

export function CreateOrganisationForm() {
  const ref = useRef<HTMLDivElement>(null);
  // 1. Définir le formulaire avec le schéma Zod
  const form = useForm<z.infer<typeof organisationCreateSchema>>({
    resolver: zodResolver(organisationCreateSchema),
    defaultValues: {
      name: "",
      handle: "",
      email: "",
      description: "",
    },
    mode: "onChange",
  })
      
  // 2. Définir le gestionnaire de soumission
  async function onSubmit(values: z.infer<typeof organisationCreateSchema>) {
    // Préparer les données dans le format attendu par l'API
    const result = await createOrganisationAction(values)
    if(result?.error && ref.current){
      ref.current.innerHTML = result.error
    }
  }
  
  return (
    <Form {...form}>
      <div ref={ref} className="flex flex-col gap-6 max-w-2xl"/>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-6 max-w-2xl">
        {/* Section Profil */}
          <AutomaticFields sections={[
            {
              fields: [
                {name: "name", required: true},
                {name: "handle", required: true},
                {name: "email", required: true},
                {name: "description", type: "textarea"},
              ]
            }
          ]} />
      </form>
    </Form>
  )
}
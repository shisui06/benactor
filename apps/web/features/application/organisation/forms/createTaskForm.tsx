'use client'

// /Users/levi/Desktop/project-integrateur/apps/web/features/application/organisation/forms/createTaskForm.tsx
import { zodResolver } from "@hookform/resolvers/zod"
import { Form } from "@workspace/ui/components/form";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { AutomaticFields } from "@/components/form/automaticFields";
import { redirect } from "next/navigation";

// Définir le schéma de validation pour la création d'une tâche
const taskCreateSchema = z.object({
  // Détails de la tâche
  titre: z.string().min(2, "Le titre doit contenir au moins 2 caractères").max(128, "Le titre ne peut pas dépasser 128 caractères"),
  description: z.string().max(256, "La description ne peut pas dépasser 256 caractères").optional(),
  
  // Paramètres de la tâche
  user_limit: z.number().int().min(1, "Le nombre minimum de bénévoles est 1").optional(),
  is_template: z.boolean().default(false),
  
  // Dates de la tâche
  start_date: z.string().optional(),
  end_date: z.string().optional(),
  
  // Organisation associée - normalement cela viendrait d'une liste déroulante
  organisation_id: z.string().optional(),
});

export function CreateTaskForm() {
  // 1. Définir le formulaire avec le schéma Zod
  const form = useForm<z.infer<typeof taskCreateSchema>>({
    resolver: zodResolver(taskCreateSchema),
    defaultValues: {
      titre: "",
      description: "",
      user_limit: 1,
      is_template: false,
      start_date: "",
      end_date: "",
      organisation_id: "",
    },
    mode: "onChange",
  })
      
  // 2. Définir le gestionnaire de soumission
  async function onSubmit(values: z.infer<typeof taskCreateSchema>) {

  }
  
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-6 max-w-2xl">
        {/* Section Détails de la tâche */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Détails de la tâche</h2>
          <AutomaticFields sections={[
            {
              fields: [
                {name: "titre", required: true},
                {name: "description", type: "textarea"}
              ]
            }
          ]} />
        </div>
        
        {/* Section Paramètres */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Paramètres</h2>
          <AutomaticFields sections={[
            {
              fields: [
                {name: "user_limit", type: "number"},
                {name: "is_template", type: "checkbox", title: "Modèle de tâche"}
              ]
            }
          ]} />
        </div>
        
        {/* Section Dates */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Période</h2>
          <AutomaticFields sections={[
            {
              fields: [
                {name: "start_date", type: "date", title: "Date de début"},
                {name: "end_date", type: "date", title: "Date de fin"}
              ]
            }
          ]} />
        </div>
        
        {/* Section Organisation */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Organisation</h2>
          <p className="text-sm text-gray-500 mb-4">
            Sélectionnez l'organisation à laquelle cette tâche sera associée.
          </p>
          {/* Idéalement, ceci serait remplacé par une liste déroulante des organisations */}
          <AutomaticFields sections={[
            {
              fields: [
                {name: "organisation_id", type: "select"}
              ]
            }
          ]} />
        </div>

        {/* Un seul bouton de soumission pour tout le formulaire */}
        <div className="flex justify-between mt-6">
          <button
            type="button"
            className="px-6 py-3 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50"
            onClick={() => window.history.back()}
          >
            Annuler
          </button>
          <button
            type="submit"
            className="px-6 py-3 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Créer la tâche
          </button>
        </div>
      </form>
    </Form>
  )
}
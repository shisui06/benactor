// /Users/levi/Desktop/project-integrateur/apps/web/app/(application)/organisation/Task/page.tsx
import React from "react";
import { CreateTaskForm } from "@/features/application/organisation/forms/createTaskForm";

export default function TaskPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Créer une tâche</h1>
      <p className="mb-8">
        Remplissez le formulaire ci-dessous pour créer une nouvelle tâche de bénévolat.
      </p>
      <CreateTaskForm />
    </div>
  );
}
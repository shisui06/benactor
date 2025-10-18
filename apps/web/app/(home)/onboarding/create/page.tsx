'use server'

// /Users/levi/Desktop/project-integrateur/apps/web/app/(application)/organisation/[section]/page.tsx
import React from "react";
import { CreateOrganisationForm } from "@/features/application/organisation/forms/createOrganisationForm";
import { getSessionUser } from "@/lib/session";
import Link from "next/link";
import { Button } from "@workspace/ui/components/button";

export default async function OrganisationPage() {
  const profile = await getSessionUser();

  return (
    <div className="flex flex-col items-center justify-center min-full py-10">
      { !profile?.data?.id &&
        (      
          <div className="">
            <h1 className="text-3xl font-bold mb-6">Vous devez être connecté pour créer une organisation</h1>
            <Link href="/onboarding?a=login">
              <Button className="w-full">Se connecter</Button>
            </Link>
          </div>
        )

      }

      <div className="mx-auto px-4 py-8"
        style={{
          opacity: profile?.data?.id ? 1 : 0.5,
          pointerEvents: profile?.data?.id ? 'auto' : 'none'
        }}
      >
        <h1 className="text-3xl font-bold mb-6">Créer une organisation</h1>
        <p className="mb-8">
          Remplissez le formulaire ci-dessous pour créer une nouvelle organisation de bénévolat.
        </p>
        <CreateOrganisationForm />
      </div>
    </div>

  );
}
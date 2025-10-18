"use client"

import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar"

export function ProfileOrg() {
  return (
    <div className="flex items-center gap-4">
      <Avatar className="h-16 w-16 bg-gray-200">
        <AvatarFallback className="bg-gray-200">ORG</AvatarFallback>
      </Avatar>
      <div className="flex flex-col">
        <h2 className="text-2xl font-semibold tracking-tight">Titre</h2>
      </div>
    </div>
  )
}

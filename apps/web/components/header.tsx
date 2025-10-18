'use server'

import Link from "next/link"
import { ProfileDemo } from "./profiles"
import { deleteSession, getSessionUser } from "@/lib/session"
import { Button } from "@workspace/ui/components/button"

export async function Header() {
  const profile = await getSessionUser()

  return (
    <header className="w-full py-4 px-8 flex items-center justify-between border-b">
      {/* Logo et nom avec ProfileDemo */}
      <ProfileDemo />
      {/* Navigation links */}
      <nav className="hidden w-full p-4 md:flex justify-end gap-6">
        <Link href="/manifesto" className="text-gray-600  hover:text-gray-900">
          manifesto
        </Link>
        <Link href="/nonprofit" className="text-gray-600 hover:text-gray-900">
          I'm a non-profit too
        </Link>
      </nav>
      {/* Auth buttons */}
      <div className="flex items-center gap-3">
        {!profile?.auth.user.id &&
          <>
            <Link
              href="/onboarding?a=signup&t=user"
              className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 text-nowrap transition"
            >
              Sign Up
            </Link>
            <Link
              href="/onboarding?a=login&t=user"
              className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800 text-nowrap transition"
            >
              Log in
            </Link>
          </>
        }
        {profile?.auth.user.id &&
          <form onSubmit={deleteSession}>
            <Button
              variant={'ghost'}
              type="submit"
              className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 text-nowrap transition"
            >
              Log out
            </Button>
          </form>
        }
      </div>
    </header>
  )
}
'use server'
import { getSessionUser } from "@/lib/session"
import { UserAvatar } from "./userAvatar"

export async function ProfileDemo() {
  const profile = await getSessionUser()
  function getTitle() {
    if (!profile?.data?.user_details) return 'Benactor'
    return profile?.data?.user_details.first_name + ' ' +  profile?.data?.user_details.last_name
  }
  return (
    <div className="flex items-center gap-4 min-w-[200px]">
      <UserAvatar to={`${profile?.auth.user?.id? '/user/profile' : '/'}`} fullName={{first_name: profile?.data?.user_details?.first_name ?? 'B', last_name: profile?.data?.user_details?.last_name ?? ''}} />
      <div className="flex flex-col">
        <h2 className="text-2xl font-semibold tracking-tight text-nowrap">{getTitle()}</h2>
        { !profile?.auth.user && (
          <p className="text-sm text-gray-500 font-mono">OBNL for OBNL</p>
        )}
        { profile?.auth.user && (
          <p className="text-sm text-gray-500 font-mono">{profile?.auth.user.email}</p>
        )}
      </div>
    </div>
  )
}

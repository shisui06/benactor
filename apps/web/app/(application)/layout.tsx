'use server'
import { UserAvatar } from "@/components/userAvatar";
import { getSessionUser } from "@/lib/session";
import { redirect } from "next/navigation";

export default async function SidebarLayout({ children }: { children: React.ReactNode }) {
  const profile = await getSessionUser()
  
  if (!profile?.auth.user) {
    redirect('/onboarding')
  }

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <div className="w-20 bg-gray-100 flex flex-col items-center py-4 border-r">
        {/* Logo - Utilisez ProfileOrg ici */}
        <div className="mb-8 flex justify-center">
          <div className="w-14 h-14 rounded-full overflow-hidden flex items-center justify-center bg-gray-200">
            <span className="text-gray-700 font-medium text-xs">ORG</span>
          </div>
        </div>
        
        {/* Navigation Icons */}
        <div className="flex flex-col items-center space-y-6">
          {/* Home Icon */}
          <button className="p-2 hover:bg-gray-200 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              <polyline points="9 22 9 12 15 12 15 22"></polyline>
            </svg>
          </button>
          
          {/* Calendar Icon */}
          <button className="p-2 hover:bg-gray-200 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
          </button>
        </div>
        
        {/* Profile at bottom (with Popover) */}
        <div className="mt-auto relative">
          <UserAvatar fullName={{first_name: profile?.data?.user_details?.first_name ?? 'B', last_name: profile?.data?.user_details?.last_name ?? ''}} to={`${profile?.auth.user?.id? '/user/profile' : '/'}`} />
          
          {/* Profile Popover */}
          
        </div>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {children}
      </div>
    </div>
  );
}
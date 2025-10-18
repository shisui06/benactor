'use client'

import { redirect } from "next/navigation"


export function UserAvatar({ fullName, to }: { fullName: {first_name: string, last_name: string}, to: string }) {
    'use client'
    function getInitials() {
        return `${ fullName.first_name.charAt(0) ?? ''}${ fullName.last_name?.charAt(0) ?? ''}`
      }
    return (
      <button 
        className="hover:bg-gray-200 rounded-full"
        onClick={()=> {if (to) redirect(to)}}
      >
        {/* Avatar simple avec les initiales */}
        <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
          <span className="text-gray-700 font-medium">{getInitials()}</span>
        </div>
      </button>
    )
  }
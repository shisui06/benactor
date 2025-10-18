"use client"

import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
} from "@workspace/ui/components/card";
import { CreateUserForm } from "../forms/createUserForm";
import { LoginUserForm } from "../forms/loginUserForm";

type LoginCardProps = {
  action: 'login' | 'signup',
  type: 'user' | 'organisation'
};

export function LoginCard({ action, type }: LoginCardProps) {
  const [activeTab, setActiveTab] = useState<"signup" | "login">(action);
  const [userType, setUserType] = useState< 'user' | 'organisation'>(type);

  useEffect(() => {
    setActiveTab(action)
    setUserType(type)
  }, [action, type])

  return (
    <Card className="max-w-md w-full">
      <CardHeader className="text-center">
      </CardHeader>
      <CardContent>
        {/* Tabs - Fond gris pour l'option sélectionnée */}
        <div className="flex mb-6">
          <button
            className={`flex-1 py-3 text-center font-medium ${
              activeTab === "login" ? "bg-gray-200" : "bg-white"
            }`}
            onClick={() => setActiveTab("login")}
          >
            Connexion
          </button>
          <button
            className={`flex-1 py-3 text-center font-medium ${
              activeTab === "signup" ? "bg-gray-200" : "bg-white"
            }`}
            onClick={() => setActiveTab("signup")}
          >
            Inscription
          </button>
        </div>

        {/* User Type Selection - Affiché pour les deux onglets */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <button
            className={`flex flex-col items-center justify-center p-8 rounded ${
              userType === "user" ? "bg-gray-400" : "bg-gray-200"
            } hover:bg-gray-300 transition-colors`}
            onClick={() => setUserType("user")}
          >
            <div className="w-12 h-12 mb-2 flex items-center justify-center border-2 border-black rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                <circle cx="12" cy="8" r="5" />
                <path d="M20 21a8 8 0 0 0-16 0" />
              </svg>
            </div>
            <span className="font-medium">Bénévole</span>
          </button>
          <button
            className={`flex flex-col items-center justify-center p-8 rounded ${
              userType === "organisation" ? "bg-gray-400" : "bg-gray-200"
            } hover:bg-gray-300 transition-colors`}
            onClick={() => setUserType("organisation")}
          >
            <div className="w-12 h-12 mb-2 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
                <rect x="2" y="7" width="20" height="14" rx="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                <path d="M6 11h4" />
                <path d="M6 15h4" />
                <path d="M14 11h4" />
                <path d="M14 15h4" />
              </svg>
            </div>
            <span className="font-medium">Entreprise</span>
          </button>
        </div>
  
        {/* Login Form */}
        { activeTab === "login" &&
          <div className="w-full py-3rounded transition-colors">
            <LoginUserForm />
          </div>
        }

        {/* Signup Form */}
        { activeTab === "signup" &&
          <div className="w-full py-3rounded transition-colors">
            <CreateUserForm />
          </div>
        }
      </CardContent>
    </Card>
  );
}
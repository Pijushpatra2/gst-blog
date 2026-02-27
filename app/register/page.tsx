"use client"

import { useRouter } from "next/navigation"
import { AppProvider } from "@/components/app-provider"
import { PublicLayout } from "@/components/layouts/public-layout"
import RegisterPage from "@/components/public-website/pages/register-page"

export default function RegisterPageRoute() {
  const router = useRouter()

  const handleLogin = (isAdmin = false) => {
    router.push(isAdmin ? "/admin" : "/dashboard")
  }

  return (
    <AppProvider>
      <PublicLayout>
        <RegisterPage onLogin={handleLogin} />
      </PublicLayout>
    </AppProvider>
  )
}

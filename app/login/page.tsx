"use client"

import { useRouter } from "next/navigation"
import { AppProvider } from "@/components/app-provider"
import { PublicLayout } from "@/components/layouts/public-layout"
import LoginPage from "@/components/public-website/pages/login-page"

export default function LoginPageRoute() {
  const router = useRouter()

  const handleLogin = (isAdmin = false) => {
    router.push(isAdmin ? "/admin" : "/dashboard")
  }

  return (
    <AppProvider>
      <PublicLayout>
        <LoginPage onLogin={handleLogin} />
      </PublicLayout>
    </AppProvider>
  )
}

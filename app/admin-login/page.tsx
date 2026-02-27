"use client"

import { useRouter } from "next/navigation"
import { AppProvider } from "@/components/app-provider"
import { PublicLayout } from "@/components/layouts/public-layout"
import AdminLoginPage from "@/components/public-website/pages/admin-login-page"

export default function AdminLoginPageRoute() {
  const router = useRouter()

  const handleLogin = (isAdmin = false) => {
    router.push(isAdmin ? "/admin" : "/dashboard")
  }

  return (
    <AppProvider>
      <PublicLayout>
        <AdminLoginPage onLogin={handleLogin} />
      </PublicLayout>
    </AppProvider>
  )
}

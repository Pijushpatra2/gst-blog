"use client"

import { AppProvider } from "@/components/app-provider"
import AdminDashboard from "@/components/admin-dashboard/admin-dashboard"

export default function AdminPage() {
  return (
    <AppProvider>
      <AdminDashboard />
    </AppProvider>
  )
}

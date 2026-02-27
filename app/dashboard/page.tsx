"use client"

import { AppProvider } from "@/components/app-provider"
import UserDashboard from "@/components/user-dashboard/user-dashboard"

export default function DashboardPage() {
  return (
    <AppProvider>
      <UserDashboard />
    </AppProvider>
  )
}

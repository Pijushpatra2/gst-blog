"use client"
import { useApp } from "./app-provider"
import UserDashboard from "./user-dashboard/user-dashboard"
import AdminDashboard from "./admin-dashboard/admin-dashboard"
import { DemoSwitcher } from "./demo-switcher"

export default function MainLayout() {
  const { state } = useApp()

  if (state.currentView === "user-dashboard") {
    return (
      <>
        <UserDashboard />
        <DemoSwitcher />
      </>
    )
  }

  if (state.currentView === "admin-dashboard") {
    return (
      <>
        <AdminDashboard />
        <DemoSwitcher />
      </>
    )
  }

  return null
}

"use client"
import { AppProvider } from "./app-provider"
import MainLayout from "./main-layout"

export default function RootLayout() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  )
}

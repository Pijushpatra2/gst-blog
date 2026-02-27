"use client"

import { AppProvider } from "@/components/app-provider"
import { PublicLayout } from "@/components/layouts/public-layout"
import HomePage from "@/components/public-website/pages/home-page"

export default function Home() {
  return (
    <AppProvider>
      <PublicLayout>
        <HomePage />
      </PublicLayout>
    </AppProvider>
  )
}

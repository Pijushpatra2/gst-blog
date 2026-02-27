"use client"

import { AppProvider } from "@/components/app-provider"
import { PublicLayout } from "@/components/layouts/public-layout"
import AboutPage from "@/components/public-website/pages/about-page"

export default function AboutPageRoute() {
  return (
    <AppProvider>
      <PublicLayout>
        <AboutPage />
      </PublicLayout>
    </AppProvider>
  )
}

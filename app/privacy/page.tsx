"use client"

import { AppProvider } from "@/components/app-provider"
import { PublicLayout } from "@/components/layouts/public-layout"
import PrivacyPage from "@/components/public-website/pages/privacy-page"

export default function PrivacyPageRoute() {
  return (
    <AppProvider>
      <PublicLayout>
        <PrivacyPage />
      </PublicLayout>
    </AppProvider>
  )
}

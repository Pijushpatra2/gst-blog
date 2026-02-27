"use client"

import { AppProvider } from "@/components/app-provider"
import { PublicLayout } from "@/components/layouts/public-layout"
import TermsPage from "@/components/public-website/pages/terms-page"

export default function TermsPageRoute() {
  return (
    <AppProvider>
      <PublicLayout>
        <TermsPage />
      </PublicLayout>
    </AppProvider>
  )
}

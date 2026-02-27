"use client"

import { AppProvider } from "@/components/app-provider"
import { PublicLayout } from "@/components/layouts/public-layout"
import FAQPage from "@/components/public-website/pages/faq-page"

export default function FAQPageRoute() {
  return (
    <AppProvider>
      <PublicLayout>
        <FAQPage />
      </PublicLayout>
    </AppProvider>
  )
}

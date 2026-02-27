"use client"

import { AppProvider } from "@/components/app-provider"
import { PublicLayout } from "@/components/layouts/public-layout"
import PricingPage from "@/components/public-website/pages/pricing-page"

export default function PricingPageRoute() {
  return (
    <AppProvider>
      <PublicLayout>
        <PricingPage />
      </PublicLayout>
    </AppProvider>
  )
}

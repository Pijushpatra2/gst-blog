"use client"

import { AppProvider } from "@/components/app-provider"
import { PublicLayout } from "@/components/layouts/public-layout"
import ContactPage from "@/components/public-website/pages/contact-page"

export default function ContactPageRoute() {
  return (
    <AppProvider>
      <PublicLayout>
        <ContactPage />
      </PublicLayout>
    </AppProvider>
  )
}

"use client"

import { AppProvider } from "@/components/app-provider"
import { PublicLayout } from "@/components/layouts/public-layout"
import BlogListPage from "@/components/public-website/pages/blog-list-page"

export default function BlogsPage() {
  return (
    <AppProvider>
      <PublicLayout>
        <BlogListPage />
      </PublicLayout>
    </AppProvider>
  )
}

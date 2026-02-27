"use client"

import { use } from "react"
import { AppProvider } from "@/components/app-provider"
import { PublicLayout } from "@/components/layouts/public-layout"
import BlogPreviewPage from "@/components/public-website/pages/blog-preview-page"

export default function BlogDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)

  return (
    <AppProvider>
      <PublicLayout>
        <BlogPreviewPage blogId={id} />
      </PublicLayout>
    </AppProvider>
  )
}

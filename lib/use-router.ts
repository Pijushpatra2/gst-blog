"use client"
import { useRouter, useSearchParams } from "next/navigation"
import { useApp } from "@/components/app-provider"
import { useEffect } from "react"

export function usePublicRouter() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { dispatch } = useApp()

  // Handle browser back/forward buttons
  useEffect(() => {
    const page = searchParams.get("page") || "home"
    const blogId = searchParams.get("blogId")
    
    dispatch({ type: "SET_PAGE", payload: page })
    if (blogId) {
      dispatch({ type: "SET_SELECTED_BLOG", payload: blogId })
    }
  }, [searchParams, dispatch])

  const navigate = (page: string, params?: Record<string, string>) => {
    const queryParams = new URLSearchParams()
    queryParams.set("page", page)
    
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value) queryParams.set(key, value)
      })
    }

    router.push(`/?${queryParams.toString()}`)
  }

  return { navigate }
}

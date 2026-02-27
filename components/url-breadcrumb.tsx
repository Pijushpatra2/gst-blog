"use client"
import { useSearchParams } from "next/navigation"
import { Copy, Check } from "lucide-react"
import { useState } from "react"

export default function URLBreadcrumb() {
  const searchParams = useSearchParams()
  const [copied, setCopied] = useState(false)

  const getFullUrl = () => {
    const page = searchParams.get("page") || "home"
    const blogId = searchParams.get("blogId")
    
    let url = `/?page=${page}`
    if (blogId) {
      url += `&blogId=${blogId}`
    }
    return url
  }

  const formatPageName = (page: string) => {
    return page
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(getFullUrl())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const currentUrl = getFullUrl()
  const page = searchParams.get("page") || "home"

  return (
    <div className="bg-background border-b border-border px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Current URL:</span>
          <code className="text-sm bg-secondary px-3 py-1.5 rounded font-mono font-medium">
            {currentUrl}
          </code>
        </div>
        <button
          onClick={copyToClipboard}
          className="p-2 hover:bg-secondary rounded transition-colors"
          title="Copy URL"
        >
          {copied ? (
            <Check size={18} className="text-green-500" />
          ) : (
            <Copy size={18} className="text-muted-foreground hover:text-foreground" />
          )}
        </button>
      </div>
    </div>
  )
}

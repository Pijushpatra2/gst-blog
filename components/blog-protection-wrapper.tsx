"use client"
import type React from "react"
import { useEffect } from "react"

interface BlogProtectionWrapperProps {
  children: React.ReactNode
  userName?: string
  disableSelection?: boolean
  disableRightClick?: boolean
}

export function BlogProtectionWrapper({
  children,
  userName,
  disableSelection = true,
  disableRightClick = true,
}: BlogProtectionWrapperProps) {
  useEffect(() => {
    if (!disableSelection && !disableRightClick) return

    const handleContextMenu = (e: MouseEvent) => {
      if (disableRightClick) {
        e.preventDefault()
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      // Disable common copy/save shortcuts
      if ((e.ctrlKey || e.metaKey) && (e.key === "c" || e.key === "x" || e.key === "s")) {
        e.preventDefault()
      }
    }

    if (disableRightClick) {
      document.addEventListener("contextmenu", handleContextMenu)
    }

    document.addEventListener("keydown", handleKeyDown)

    return () => {
      if (disableRightClick) {
        document.removeEventListener("contextmenu", handleContextMenu)
      }
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [disableSelection, disableRightClick])

  return (
    <div
      style={
        {
          userSelect: disableSelection ? "none" : "auto",
          WebkitUserSelect: disableSelection ? "none" : "auto",
        } as React.CSSProperties
      }
      className="blog-content-wrapper"
    >
      {children}
    </div>
  )
}

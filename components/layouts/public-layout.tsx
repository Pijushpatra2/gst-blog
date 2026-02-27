"use client"

import React from "react"

import { useRouter } from "next/navigation"
import { useApp } from "../app-provider"
import { mockCurrentUser, mockAdminUser } from "@/lib/mock-data"
import Navbar from "../public-website/navbar"
import Footer from "../public-website/footer"

export function PublicLayout({ children }: { children: React.ReactNode }) {
  const { dispatch } = useApp()
  const router = useRouter()

  const handleLogin = (isAdmin = false) => {
    dispatch({ type: "SET_USER", payload: isAdmin ? mockAdminUser : mockCurrentUser })
    dispatch({ type: "SET_LOGGED_IN", payload: true })
    router.push(isAdmin ? "/admin" : "/dashboard")
  }

  const handleLogout = () => {
    dispatch({ type: "SET_USER", payload: null })
    dispatch({ type: "SET_LOGGED_IN", payload: false })
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar onLogin={handleLogin} onLogout={handleLogout} />
      <main className="pt-16 flex-1">
        {children}
      </main>
      <Footer />
    </div>
  )
}

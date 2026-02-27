"use client"
import { Button } from "@/components/ui/button"
import type React from "react"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { useApp } from "../../app-provider"

interface LoginPageProps {
  onLogin: (isAdmin?: boolean) => void
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const { dispatch } = useApp()
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    dispatch({ type: "SET_USER", payload: { id: "1", name: "User", email, subscription: "pro" } as any })
    dispatch({ type: "SET_LOGGED_IN", payload: true })
    dispatch({ type: "SET_VIEW", payload: "user-dashboard" })
    onLogin(false)
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
          <p className="text-muted-foreground">Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-semibold mb-2">Email</label>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Password</label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••"
            />
          </div>

          <Button type="submit" className="w-full">
            Sign In
          </Button>
        </form>

        <Button
          variant="outline"
          className="w-full text-sm bg-transparent"
          onClick={() => router.push("/register")}
        >
          Create Account
        </Button>
      </div>
    </div>
  )
}

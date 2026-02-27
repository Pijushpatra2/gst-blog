"use client"
import { useApp } from "../app-provider"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState } from "react"

interface NavbarProps {
  onLogin: (isAdmin?: boolean) => void
  onLogout: () => void
}

export default function Navbar({ onLogin, onLogout }: NavbarProps) {
  const { state, dispatch } = useApp()
  const router = useRouter()
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNavigate = (path: string) => {
    router.push(path)
    setMobileOpen(false)
  }

  const handleLogout = () => {
    onLogout()
    router.push("/")
  }

  return (
    <nav className="fixed top-0 w-full bg-background border-b border-border shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavigate("/")}>
            <div className="w-8 h-8 bg-primary rounded-lg"></div>
            <span className="font-bold text-lg">BlogHub</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            <button onClick={() => handleNavigate("/")} className="px-3 py-2 text-sm hover:bg-secondary rounded">
              Home
            </button>
            <button onClick={() => handleNavigate("/blogs")} className="px-3 py-2 text-sm hover:bg-secondary rounded">
              Blogs
            </button>
            <button onClick={() => handleNavigate("/pricing")} className="px-3 py-2 text-sm hover:bg-secondary rounded">
              Pricing
            </button>
            <button onClick={() => handleNavigate("/about")} className="px-3 py-2 text-sm hover:bg-secondary rounded">
              About
            </button>
            <button onClick={() => handleNavigate("/faq")} className="px-3 py-2 text-sm hover:bg-secondary rounded">
              FAQ
            </button>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-2">
            {state.isLoggedIn ? (
              <>
                <span className="text-sm mr-2">Welcome, {state.currentUser?.name}</span>
                <Button variant="outline" size="sm" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleNavigate("/login")}
                  className="text-xs sm:text-sm"
                >
                  Login
                </Button>
                <Button size="sm" onClick={() => handleNavigate("/register")} className="text-xs sm:text-sm">
                  Sign Up
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <button
              onClick={() => handleNavigate("/")}
              className="block w-full text-left px-3 py-2 text-sm hover:bg-secondary rounded"
            >
              Home
            </button>
            <button
              onClick={() => handleNavigate("/blogs")}
              className="block w-full text-left px-3 py-2 text-sm hover:bg-secondary rounded"
            >
              Blogs
            </button>
            <button
              onClick={() => handleNavigate("pricing")}
              className="block w-full text-left px-3 py-2 text-sm hover:bg-secondary rounded"
            >
              Pricing
            </button>
            <button
              onClick={() => handleNavigate("about")}
              className="block w-full text-left px-3 py-2 text-sm hover:bg-secondary rounded"
            >
              About
            </button>
            <button
              onClick={() => handleNavigate("faq")}
              className="block w-full text-left px-3 py-2 text-sm hover:bg-secondary rounded"
            >
              FAQ
            </button>
            <div className="pt-2 border-t border-border flex gap-2">
              {state.isLoggedIn ? (
                <Button variant="outline" size="sm" onClick={handleLogout} className="flex-1 bg-transparent">
                  Logout
                </Button>
              ) : (
                <>
                  <Button variant="outline" size="sm" onClick={() => handleNavigate("login")} className="flex-1">
                    Login
                  </Button>
                  <Button size="sm" onClick={() => handleNavigate("register")} className="flex-1">
                    Sign Up
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

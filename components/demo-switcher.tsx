"use client"
import { useApp } from "./app-provider"
import { Button } from "@/components/ui/button"
import { mockCurrentUser, mockAdminUser } from "@/lib/mock-data"

export function DemoSwitcher() {
  const { state, dispatch } = useApp()

  const handleSwitchToUser = () => {
    dispatch({ type: "SET_USER", payload: mockCurrentUser })
    dispatch({ type: "SET_LOGGED_IN", payload: true })
    dispatch({ type: "SET_VIEW", payload: "user-dashboard" })
    dispatch({ type: "SET_PAGE", payload: "overview" })
  }

  const handleSwitchToAdmin = () => {
    dispatch({ type: "SET_USER", payload: mockAdminUser })
    dispatch({ type: "SET_LOGGED_IN", payload: true })
    dispatch({ type: "SET_VIEW", payload: "admin-dashboard" })
  }

  const handleSwitchToPublic = () => {
    dispatch({ type: "RESET_STATE" })
    dispatch({ type: "SET_VIEW", payload: "public" })
    dispatch({ type: "SET_PAGE", payload: "home" })
  }

  if (state.isLoggedIn) {
    return (
      <div className="fixed bottom-6 right-6 bg-card border border-border rounded-lg p-3 shadow-lg z-50">
        <p className="text-xs font-semibold mb-2">Quick Demo Switch</p>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={handleSwitchToPublic} className="text-xs bg-transparent">
            Public
          </Button>
          <Button size="sm" variant="outline" onClick={handleSwitchToUser} className="text-xs bg-transparent">
            User
          </Button>
          <Button size="sm" variant="outline" onClick={handleSwitchToAdmin} className="text-xs bg-transparent">
            Admin
          </Button>
        </div>
      </div>
    )
  }

  return null
}

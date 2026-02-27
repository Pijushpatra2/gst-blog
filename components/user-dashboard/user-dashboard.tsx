"use client"
import { useApp } from "../app-provider"
import { LogOut, Menu, X } from "lucide-react"
import { useState } from "react"
import DashboardOverview from "./pages/dashboard-overview"
import BlogReader from "./pages/blog-reader"
import MyBookmarks from "./pages/my-bookmarks"
import MyHighlights from "./pages/my-highlights"
import ConfusionMarks from "./pages/confusion-marks"
import Messages from "./pages/messages"
import PaidCalls from "./pages/paid-calls"
import PaymentHistory from "./pages/payment-history"
import Notifications from "./pages/notifications"
import ProfileSettings from "./pages/profile-settings"
import SecuritySettings from "./pages/security-settings"

const TABS = [
  { id: "overview", label: "Dashboard Overview" },
  { id: "reader", label: "Blog Reader" },
  { id: "bookmarks", label: "My Bookmarks" },
  { id: "highlights", label: "My Highlights" },
  { id: "confusion", label: "Marked as Confusing" },
  { id: "messages", label: "Messages" },
  { id: "paid-calls", label: "Book a Call" },
  { id: "call-history", label: "Call History" },
  { id: "payments", label: "Payment History" },
  { id: "notifications", label: "Notifications" },
  { id: "profile", label: "Profile Settings" },
  { id: "security", label: "Security Settings" },
]

export default function UserDashboard() {
  const { dispatch, state } = useApp()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("overview")

  const handleLogout = () => {
    dispatch({ type: "RESET_STATE" })
    dispatch({ type: "SET_VIEW", payload: "public" })
    dispatch({ type: "SET_PAGE", payload: "home" })
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside
        className={`fixed md:relative w-64 bg-card border-r border-border h-screen overflow-y-auto transition-all duration-300 z-40 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-primary rounded-lg"></div>
            <span className="font-bold">BlogHub</span>
          </div>

          <div className="mb-8 p-3 bg-secondary rounded-lg">
            <p className="text-sm font-semibold">{state.currentUser?.name}</p>
            <p className="text-xs text-muted-foreground">{state.currentUser?.subscription} Plan</p>
          </div>

          <nav className="space-y-2">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id)
                  setMobileOpen(false)
                }}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-colors ${
                  activeTab === tab.id ? "bg-primary text-primary-foreground" : "hover:bg-secondary"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <button
            onClick={handleLogout}
            className="w-full mt-8 px-4 py-3 flex items-center gap-2 text-sm hover:bg-secondary rounded-lg"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Mobile Header */}
        <div className="md:hidden sticky top-0 bg-background border-b border-border p-4 flex items-center justify-between z-30">
          <h2 className="font-bold">{TABS.find((t) => t.id === activeTab)?.label}</h2>
          <button onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <div className="p-6">
          {activeTab === "overview" && <DashboardOverview />}
          {activeTab === "reader" && <BlogReader />}
          {activeTab === "bookmarks" && <MyBookmarks />}
          {activeTab === "highlights" && <MyHighlights />}
          {activeTab === "confusion" && <ConfusionMarks />}
          {activeTab === "messages" && <Messages />}
          {activeTab === "paid-calls" && <PaidCalls />}
          {activeTab === "call-history" && <PaymentHistory />}
          {activeTab === "payments" && <PaymentHistory />}
          {activeTab === "notifications" && <Notifications />}
          {activeTab === "profile" && <ProfileSettings />}
          {activeTab === "security" && <SecuritySettings />}
        </div>
      </main>
    </div>
  )
}

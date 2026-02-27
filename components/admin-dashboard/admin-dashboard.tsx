"use client"
import { useApp } from "../app-provider"
import { LogOut, Menu, X } from "lucide-react"
import { useState } from "react"
import AdminOverview from "./pages/admin-overview"
import BlogManagement from "./pages/blog-management"
import UserManagement from "./pages/user-management"
import SubscriptionPlans from "./pages/subscription-plans"
import HighlightsAnalytics from "./pages/highlights-analytics"
import ConfusionAnalytics from "./pages/confusion-analytics"
import UserMessages from "./pages/user-messages"
import CallManagement from "./pages/call-management"
import SystemSettings from "./pages/system-settings"
import CategoryManagement from "./pages/category-management"
import PlanManagement from "./pages/plan-management"
import { API } from "@/lib/api"
import { useRouter } from "next/navigation";

const ADMIN_TABS = [
  { id: "overview", label: "Dashboard Overview" },
  { id: "blogs", label: "Blog Management" },
  { id: "categories", label: "Manage Categories" },
  { id: "users", label: "User Management" },
  { id: "subscriptions", label: "Subscription Plans" },
  { id: "plans", label: "Plan Management" },
  { id: "highlights", label: "Highlights Analytics" },
  { id: "confusion", label: "Confusion Marks" },
  { id: "messages", label: "User Messages" },
  { id: "calls", label: "Call Management" },
  { id: "settings", label: "System Settings" },
]

export default function AdminDashboard() {
  const router = useRouter();
  const { dispatch, state } = useApp()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("overview")

const handleLogout = async () => {
  try {
    const token = localStorage.getItem("admin_token");

    if (token) {
      await API.post(
        "/admin/logout",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    }

    localStorage.removeItem("admin_token");
    localStorage.removeItem("otp_email");

    dispatch({ type: "RESET_STATE" });
    dispatch({ type: "SET_VIEW", payload: "public" });
    dispatch({ type: "SET_PAGE", payload: "home" });

    router.push("/admin-login");
  } catch (error: any) {
    console.error("❌ Logout Error:", error.response?.data || error.message);

    localStorage.removeItem("admin_token");
    localStorage.removeItem("otp_email");

    dispatch({ type: "RESET_STATE" });

    router.push("/admin-login");
  }
};


  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return <AdminOverview />
      case "blogs":
        return <BlogManagement />
      case "categories":
        return <CategoryManagement />
      case "users":
        return <UserManagement />
      case "subscriptions":
        return <SubscriptionPlans />
      case "plans":
        return <PlanManagement />
      case "highlights":
        return <HighlightsAnalytics />
      case "confusion":
        return <ConfusionAnalytics />
      case "messages":
        return <UserMessages />
      case "calls":
        return <CallManagement />
      case "settings":
        return <SystemSettings />
      default:
        return <AdminOverview />
    }
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Admin Sidebar */}
      <aside
        className={`fixed md:relative w-64 bg-card border-r border-border h-screen overflow-y-auto transition-all duration-300 z-40 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-primary rounded-lg"></div>
            <span className="font-bold">BlogHub Admin</span>
          </div>

          <div className="mb-8 p-3 bg-red-100 border border-red-300 rounded-lg">
            <p className="text-sm font-semibold text-red-900">Admin Panel</p>
            <p className="text-xs text-red-800">{state.currentUser?.name}</p>
          </div>

          <nav className="space-y-2">
            {ADMIN_TABS.map((tab) => (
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
      <main className="flex-1 overflow-auto">
        <div className="sticky top-0 bg-background border-b border-border p-4 flex items-center justify-between md:hidden">
          <h1 className="font-bold">BlogHub Admin</h1>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 hover:bg-secondary rounded-lg">
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <div className="p-8">{renderTabContent()}</div>
      </main>
    </div>
  )
}

"use client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { Settings } from "lucide-react"

export default function SystemSettings() {
  const [settings, setSettings] = useState({
    siteName: "BlogHub",
    supportEmail: "support@bloghub.com",
    maintenanceMode: false,
  })

  const handleSave = () => {
    alert("Settings saved successfully!")
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">System Settings</h1>

      <div className="max-w-2xl space-y-6">
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-xl font-bold mb-6">General Settings</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Site Name</label>
              <Input
                value={settings.siteName}
                onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Support Email</label>
              <Input
                type="email"
                value={settings.supportEmail}
                onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
              />
            </div>

            <div className="flex items-center gap-3 p-4 border border-border rounded-lg">
              <input
                type="checkbox"
                checked={settings.maintenanceMode}
                onChange={(e) => setSettings({ ...settings, maintenanceMode: e.target.checked })}
                className="w-4 h-4"
              />
              <label className="text-sm font-semibold">Enable Maintenance Mode</label>
            </div>

            <Button onClick={handleSave}>Save Settings</Button>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Settings size={20} /> Database Management
          </h2>
          <Button variant="outline" className="gap-2 bg-transparent">
            Backup Database
          </Button>
        </div>
      </div>
    </div>
  )
}

"use client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useApp } from "../../app-provider"
import { useState } from "react"

export default function ProfileSettings() {
  const { state } = useApp()
  const [formData, setFormData] = useState({
    name: state.currentUser?.name || "",
    email: state.currentUser?.email || "",
  })

  const handleSave = () => {
    alert("Profile updated successfully!")
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Profile Settings</h1>

      <div className="max-w-2xl space-y-6">
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-xl font-bold mb-6">Account Information</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Full Name</label>
              <Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Email Address</label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <Button onClick={handleSave} className="mt-4">
              Save Changes
            </Button>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">Subscription Information</h2>
          <div className="space-y-2 text-sm">
            <p>
              <span className="font-semibold">Plan:</span> {state.currentUser?.subscription}
            </p>
            <p>
              <span className="font-semibold">Renews:</span> {state.currentUser?.subscriptionEnd}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

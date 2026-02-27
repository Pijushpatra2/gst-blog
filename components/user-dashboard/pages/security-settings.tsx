"use client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"

export default function SecuritySettings() {
  const [passwords, setPasswords] = useState({ current: "", new: "", confirm: "" })

  const handleChangePassword = () => {
    if (passwords.new !== passwords.confirm) {
      alert("Passwords don't match!")
      return
    }
    alert("Password changed successfully!")
    setPasswords({ current: "", new: "", confirm: "" })
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Security Settings</h1>

      <div className="max-w-2xl space-y-6">
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-xl font-bold mb-6">Change Password</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Current Password</label>
              <Input
                type="password"
                value={passwords.current}
                onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">New Password</label>
              <Input
                type="password"
                value={passwords.new}
                onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Confirm Password</label>
              <Input
                type="password"
                value={passwords.confirm}
                onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
              />
            </div>

            <Button onClick={handleChangePassword} className="mt-4">
              Update Password
            </Button>
          </div>
        </div>

        <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4 text-orange-900">Two-Factor Authentication</h2>
          <p className="text-sm text-orange-800 mb-4">
            Add an extra layer of security to your account by enabling two-factor authentication.
          </p>
          <Button variant="outline">Enable 2FA</Button>
        </div>
      </div>
    </div>
  )
}

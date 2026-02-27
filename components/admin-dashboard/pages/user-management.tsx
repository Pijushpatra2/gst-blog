"use client"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { useState } from "react"

export default function UserManagement() {
  const [searchQuery, setSearchQuery] = useState("")

  const mockUsers = [
    { id: "1", name: "John Doe", email: "john@example.com", subscription: "premium", joined: "2024-01-15" },
    { id: "2", name: "Jane Smith", email: "jane@example.com", subscription: "pro", joined: "2024-01-20" },
    { id: "3", name: "Alex Johnson", email: "alex@example.com", subscription: "free", joined: "2024-02-01" },
    { id: "4", name: "Sarah Chen", email: "sarah@example.com", subscription: "pro", joined: "2024-02-05" },
  ]

  const filteredUsers = mockUsers.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">User Management</h1>

      <div className="mb-6">
        <Search className="absolute left-3 top-3 text-muted-foreground" size={18} />
        <Input
          placeholder="Search users..."
          className="pl-10"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="border border-border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-secondary border-b border-border">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">Name</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Email</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Subscription</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Joined</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id} className="border-b border-border hover:bg-secondary/30">
                <td className="px-6 py-3 text-sm font-semibold">{user.name}</td>
                <td className="px-6 py-3 text-sm">{user.email}</td>
                <td className="px-6 py-3 text-sm">
                  <span
                    className={`px-3 py-1 rounded text-xs font-semibold ${
                      user.subscription === "premium"
                        ? "bg-yellow-100 text-yellow-800"
                        : user.subscription === "pro"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {user.subscription}
                  </span>
                </td>
                <td className="px-6 py-3 text-sm">{user.joined}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

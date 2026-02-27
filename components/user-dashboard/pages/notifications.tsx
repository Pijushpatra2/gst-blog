"use client"
import { Bell, Trash2 } from "lucide-react"
import { useState } from "react"

export default function Notifications() {
  const [notifications, setNotifications] = useState([
    {
      id: "1",
      title: "New Article Published",
      message: "Advanced TypeScript Patterns is now available",
      time: "2 hours ago",
      read: false,
    },
    {
      id: "2",
      title: "Subscription Renewed",
      message: "Your monthly subscription has been renewed",
      time: "1 day ago",
      read: true,
    },
    {
      id: "3",
      title: "Call Scheduled",
      message: "Your paid call is confirmed for tomorrow at 3 PM",
      time: "3 days ago",
      read: true,
    },
  ])

  const handleDelete = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id))
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Notifications</h1>

      {notifications.length > 0 ? (
        <div className="space-y-3">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className={`border rounded-lg p-4 flex items-start justify-between ${
                notif.read ? "bg-card border-border" : "bg-blue-50 border-blue-200"
              }`}
            >
              <div className="flex-1">
                <h3 className="font-semibold">{notif.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{notif.message}</p>
                <p className="text-xs text-muted-foreground mt-2">{notif.time}</p>
              </div>
              <button
                onClick={() => handleDelete(notif.id)}
                className="p-2 hover:bg-secondary rounded-lg flex-shrink-0"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 border border-dashed border-border rounded-lg">
          <Bell size={48} className="text-muted-foreground mb-4" />
          <p className="text-muted-foreground">You're all caught up!</p>
        </div>
      )}
    </div>
  )
}

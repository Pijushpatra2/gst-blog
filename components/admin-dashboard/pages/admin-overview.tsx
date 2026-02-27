"use client"
import { Users, BookOpen, CreditCard, AlertCircle } from "lucide-react"

export default function AdminOverview() {
  const stats = [
    { icon: BookOpen, label: "Total Articles", value: "127", color: "text-blue-500" },
    { icon: Users, label: "Total Users", value: "2,341", color: "text-green-500" },
    { icon: CreditCard, label: "Monthly Revenue", value: "$12,450", color: "text-purple-500" },
    { icon: AlertCircle, label: "Confusion Marks", value: "23", color: "text-orange-500" },
  ]

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <div key={idx} className="bg-card border border-border rounded-lg p-6">
              <Icon className={`${stat.color} mb-2`} size={28} />
              <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          )
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">Recent Articles</h2>
          <div className="space-y-3">
            {[
              { title: "Web Performance Tips", author: "Emma Wilson", date: "2024-02-15" },
              { title: "CSS Grid Mastery", author: "Lisa Park", date: "2024-02-14" },
              { title: "Node.js Scaling", author: "Jordan Smith", date: "2024-02-13" },
            ].map((item, idx) => (
              <div key={idx} className="pb-3 border-b border-border last:border-b-0">
                <p className="font-semibold text-sm">{item.title}</p>
                <p className="text-xs text-muted-foreground">
                  By {item.author} • {item.date}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">Top Users</h2>
          <div className="space-y-3">
            {[
              { name: "John Doe", reads: "34 articles" },
              { name: "Jane Smith", reads: "28 articles" },
              { name: "Alex Johnson", reads: "22 articles" },
            ].map((item, idx) => (
              <div key={idx} className="pb-3 border-b border-border last:border-b-0">
                <p className="font-semibold text-sm">{item.name}</p>
                <p className="text-xs text-muted-foreground">{item.reads}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

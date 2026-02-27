"use client"
import { mockBlogs } from "@/lib/mock-data"
import { BookMarked, MessageSquare, Phone, BookOpen } from "lucide-react"

export default function DashboardOverview() {
  const stats = [
    { icon: BookOpen, label: "Articles Read", value: "24", color: "text-blue-500" },
    { icon: BookMarked, label: "Bookmarked", value: "12", color: "text-green-500" },
    { icon: MessageSquare, label: "Messages", value: "5", color: "text-orange-500" },
    { icon: Phone, label: "Calls Booked", value: "2", color: "text-purple-500" },
  ]

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard Overview</h1>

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

      {/* Recent Articles */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4">Recommended for You</h2>
        <div className="space-y-4">
          {mockBlogs.slice(0, 3).map((blog) => (
            <div key={blog.id} className="pb-4 border-b border-border last:border-b-0">
              <h3 className="font-semibold mb-1">{blog.title}</h3>
              <p className="text-sm text-muted-foreground mb-2">{blog.excerpt}</p>
              <div className="flex gap-2">
                <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">{blog.category}</span>
                <span className="text-xs text-muted-foreground">{blog.readTime} min read</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

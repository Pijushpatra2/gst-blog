"use client"
import { useApp } from "../../app-provider"
import { Highlighter } from "lucide-react"
import { mockBlogs } from "@/lib/mock-data"

// Dummy highlights data
const dummyHighlights = [
  {
    id: "hl-1",
    blogId: "1",
    userId: "user-1",
    text: "React Hooks have revolutionized the way we write functional components",
    color: "yellow",
  },
  {
    id: "hl-2",
    blogId: "1",
    userId: "user-2",
    text: "useState hook allows you to add state to functional components",
    color: "yellow",
  },
  { id: "hl-3", blogId: "1", userId: "user-3", text: "useEffect hook lets you perform side effects", color: "green" },
  {
    id: "hl-4",
    blogId: "2",
    userId: "user-1",
    text: "TypeScript offers powerful features for building large-scale applications",
    color: "blue",
  },
  { id: "hl-5", blogId: "2", userId: "user-4", text: "Generics provide flexible and reusable code", color: "yellow" },
  {
    id: "hl-6",
    blogId: "3",
    userId: "user-2",
    text: "Node.js has become a go-to choice for backend development",
    color: "pink",
  },
  {
    id: "hl-7",
    blogId: "3",
    userId: "user-5",
    text: "Microservices architecture improves scalability",
    color: "green",
  },
  { id: "hl-8", blogId: "4", userId: "user-3", text: "Performance is critical for user experience", color: "yellow" },
  {
    id: "hl-9",
    blogId: "5",
    userId: "user-4",
    text: "CSS Grid provides a powerful two-dimensional layout system",
    color: "blue",
  },
]

export default function HighlightsAnalytics() {
  const { state } = useApp()

  // Use dummy data if no real highlights exist
  const highlights = state.userHighlights.length > 0 ? state.userHighlights : dummyHighlights

  const highlightsByBlog = mockBlogs.reduce(
    (acc, blog) => {
      const blogHighlights = highlights.filter((h) => h.blogId === blog.id)
      if (blogHighlights.length > 0) {
        acc[blog.id] = { title: blog.title, highlights: blogHighlights }
      }
      return acc
    },
    {} as Record<string, { title: string; highlights: typeof highlights }>,
  )

  const getColorClass = (color: string) => {
    const colors: Record<string, string> = {
      yellow: "bg-yellow-100 border-yellow-400",
      green: "bg-green-100 border-green-400",
      blue: "bg-blue-100 border-blue-400",
      pink: "bg-pink-100 border-pink-400",
    }
    return colors[color] || "bg-yellow-100 border-yellow-400"
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Highlights Analytics</h1>

      <div className="bg-card border border-border rounded-lg p-6 mb-6">
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <p className="text-muted-foreground text-sm">Total Highlights</p>
            <p className="text-3xl font-bold">{highlights.length}</p>
          </div>
          <div>
            <p className="text-muted-foreground text-sm">Articles with Highlights</p>
            <p className="text-3xl font-bold">{Object.keys(highlightsByBlog).length}</p>
          </div>
          <div>
            <p className="text-muted-foreground text-sm">Average per Article</p>
            <p className="text-3xl font-bold">
              {Object.keys(highlightsByBlog).length > 0
                ? Math.round(highlights.length / Object.keys(highlightsByBlog).length)
                : 0}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {Object.keys(highlightsByBlog).length > 0 ? (
          Object.entries(highlightsByBlog).map(([blogId, { title, highlights: blogHighlights }]) => (
            <div key={blogId} className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-bold mb-3">
                {title} <span className="text-sm text-muted-foreground">({blogHighlights.length} highlights)</span>
              </h3>
              <div className="space-y-2">
                {blogHighlights.map((hl) => (
                  <div key={hl.id} className={`border-l-4 p-3 rounded ${getColorClass(hl.color)}`}>
                    <p className="text-sm">"{hl.text}"</p>
                  </div>
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-12 border border-dashed border-border rounded-lg">
            <Highlighter size={48} className="text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No highlights yet</p>
          </div>
        )}
      </div>
    </div>
  )
}

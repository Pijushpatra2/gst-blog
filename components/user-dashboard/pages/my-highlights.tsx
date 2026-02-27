"use client"
import { useApp } from "../../app-provider"
import { mockBlogs } from "@/lib/mock-data"
import { Trash2, Highlighter } from "lucide-react"

export default function MyHighlights() {
  const { state, dispatch } = useApp()

  const highlightsByBlog = mockBlogs.reduce(
    (acc, blog) => {
      acc[blog.id] = state.userHighlights.filter((h) => h.blogId === blog.id)
      return acc
    },
    {} as Record<string, typeof state.userHighlights>,
  )

  const blogsWithHighlights = mockBlogs.filter((b) => highlightsByBlog[b.id].length > 0)

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">My Highlights</h1>

      {blogsWithHighlights.length > 0 ? (
        <div className="space-y-8">
          {blogsWithHighlights.map((blog) => (
            <div key={blog.id} className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">{blog.title}</h3>
              <div className="space-y-3">
                {highlightsByBlog[blog.id].map((highlight) => (
                  <div
                    key={highlight.id}
                    className="bg-yellow-100 border-l-4 border-yellow-400 p-4 flex items-start justify-between"
                  >
                    <p className="text-foreground">{highlight.text}</p>
                    <button
                      onClick={() => dispatch({ type: "REMOVE_HIGHLIGHT", payload: highlight.id })}
                      className="p-1 text-red-500 hover:bg-red-100 rounded ml-2 flex-shrink-0"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 border border-dashed border-border rounded-lg">
          <Highlighter size={48} className="text-muted-foreground mb-4" />
          <p className="text-muted-foreground">You haven't created any highlights yet</p>
        </div>
      )}
    </div>
  )
}

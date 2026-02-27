"use client"
import { useApp } from "../../app-provider"
import { Button } from "@/components/ui/button"
import { mockBlogs } from "@/lib/mock-data"
import { BookMarked, Play } from "lucide-react"

export default function MyBookmarks() {
  const { state, dispatch } = useApp()

  const bookmarkedItems = state.userBookmarks
    .map((bookmark) => {
      const blog = mockBlogs.find((b) => b.id === bookmark.blogId)
      return { bookmark, blog }
    })
    .filter(({ blog }) => blog)

  const handleContinueReading = (blogId: string, readingPosition: number) => {
    dispatch({ type: "SET_SELECTED_BLOG", payload: blogId })
    dispatch({ type: "SET_READING_POSITION", payload: readingPosition })
    dispatch({ type: "SET_PAGE", payload: "blog-reader" })
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">My Bookmarks</h1>

      {bookmarkedItems.length > 0 ? (
        <div className="space-y-4">
          {bookmarkedItems.map(({ bookmark, blog }) => (
            <div
              key={bookmark.blogId}
              className="bg-card border border-border rounded-lg p-6 flex items-start justify-between"
            >
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-2">{blog!.title}</h3>
                <p className="text-muted-foreground mb-3">{blog!.excerpt}</p>
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex-1 max-w-xs">
                    <div className="flex justify-between mb-1">
                      <span className="text-xs font-semibold text-foreground">Progress</span>
                      <span className="text-xs text-muted-foreground">{Math.round(bookmark.readingPosition)}%</span>
                    </div>
                    <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all"
                        style={{ width: `${bookmark.readingPosition}%` }}
                      />
                    </div>
                  </div>
                </div>
                {bookmark.readingPositionText && (
                  <p className="text-xs text-muted-foreground italic mb-3">
                    Last read: "{bookmark.readingPositionText.substring(0, 40)}..."
                  </p>
                )}
                <div className="flex gap-2 flex-wrap">
                  <span className="text-xs bg-primary/20 text-primary px-3 py-1 rounded">{blog!.category}</span>
                  <span className="text-xs text-muted-foreground">{blog!.readTime} min read</span>
                </div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button
                  onClick={() => handleContinueReading(blog!.id, bookmark.readingPosition)}
                  className="p-2 text-primary hover:bg-primary/10 rounded-lg flex items-center justify-center gap-2 font-semibold text-sm"
                  title="Continue reading from where you left off"
                >
                  <Play size={18} fill="currentColor" />
                  <span>Continue</span>
                </button>
                <button
                  onClick={() => dispatch({ type: "REMOVE_BOOKMARK", payload: blog!.id })}
                  className="p-2 text-primary hover:bg-secondary rounded-lg flex-shrink-0"
                  title="Remove bookmark"
                >
                  <BookMarked size={24} fill="currentColor" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 border border-dashed border-border rounded-lg">
          <BookMarked size={48} className="text-muted-foreground mb-4" />
          <p className="text-muted-foreground mb-4">You haven't bookmarked any articles yet</p>
          <Button variant="outline">Browse Articles</Button>
        </div>
      )}
    </div>
  )
}

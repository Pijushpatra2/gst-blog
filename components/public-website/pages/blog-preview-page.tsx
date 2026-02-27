"use client"
import { useApp } from "../../app-provider"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { mockBlogs } from "@/lib/mock-data"
import { ArrowLeft, Lock, Heart, Bookmark } from "lucide-react"

interface BlogPreviewPageProps {
  blogId: string | null
}

export default function BlogPreviewPage({ blogId }: BlogPreviewPageProps) {
  const { state, dispatch } = useApp()
  const router = useRouter()

  const blog = mockBlogs.find((b) => b.id === blogId)

  if (!blog) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <button
          onClick={() => router.push("/blogs")}
          className="flex items-center gap-2 text-primary hover:underline mb-8"
        >
          <ArrowLeft size={20} />
          Back to Articles
        </button>
        <p>Article not found</p>
      </div>
    )
  }

  const isBookmarked = state.userBookmarks.includes(blog.id)
  const isSubscribed = state.currentUser?.subscription === "premium" || state.currentUser?.subscription === "pro"
  const canReadFull = !blog.premium || isSubscribed

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <button
          onClick={() => router.push("/blogs")}
          className="flex items-center gap-2 text-primary hover:underline mb-8"
        >
          <ArrowLeft size={20} />
          Back to Articles
        </button>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm bg-primary/20 text-primary px-3 py-1 rounded">{blog.category}</span>
            {blog.premium && (
              <span className="text-sm bg-orange-100 text-orange-700 px-3 py-1 rounded flex items-center gap-1">
                <Lock size={14} />
                Premium
              </span>
            )}
          </div>
          <h1 className="text-4xl font-bold mb-4">{blog.title}</h1>
          <div className="flex items-center justify-between text-muted-foreground">
            <div className="flex items-center gap-4">
              <span>{blog.author}</span>
              <span>•</span>
              <span>{blog.published}</span>
              <span>•</span>
              <span>{blog.readTime} min read</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => dispatch({ type: "TOGGLE_BOOKMARK", payload: blog.id })}
                className={`p-2 rounded-lg hover:bg-secondary ${isBookmarked ? "text-primary" : ""}`}
              >
                <Bookmark size={20} fill={isBookmarked ? "currentColor" : "none"} />
              </button>
              <button className="p-2 rounded-lg hover:bg-secondary">
                <Heart size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Cover Image */}
        <div className="aspect-video bg-muted rounded-lg overflow-hidden mb-8">
          <img src={blog.coverImage || "/placeholder.svg"} alt={blog.title} className="w-full h-full object-cover" />
        </div>

        {/* Content */}
        <article className="prose prose-lg max-w-none mb-8">
          <p className="text-lg leading-relaxed text-foreground">{blog.content}</p>

          {/* Preview Overlay */}
          {!canReadFull && (
            <div className="my-8 p-8 border-2 border-dashed border-primary/30 rounded-lg bg-primary/5 text-center">
              <Lock size={48} className="mx-auto mb-4 text-primary" />
              <h3 className="text-2xl font-bold mb-2">Subscribe to Read Full Article</h3>
              <p className="text-muted-foreground mb-6">
                Unlock this premium article and access to all our exclusive content with a subscription.
              </p>
              <Button size="lg" onClick={() => router.push("/pricing")}>
                Explore Plans
              </Button>
            </div>
          )}

          {canReadFull && <p className="text-lg leading-relaxed text-foreground">{blog.fullContent}</p>}
        </article>

        {/* Tags */}
        <div className="flex gap-2 mb-8">
          {blog.tags.map((tag) => (
            <span key={tag} className="text-sm bg-secondary px-3 py-1 rounded-full text-foreground">
              #{tag}
            </span>
          ))}
        </div>

        {/* Engagement Section */}
        <div className="border-t border-border pt-6">
          <p className="text-muted-foreground mb-4">{blog.likes} people found this helpful</p>
          <button className="px-6 py-3 border border-border rounded-lg hover:bg-secondary transition-colors">
            Was this helpful?
          </button>
        </div>
      </div>
    </div>
  )
}

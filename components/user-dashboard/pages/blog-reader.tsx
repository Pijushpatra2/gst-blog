"use client"
import { useApp } from "../../app-provider"
import { Input } from "@/components/ui/input"
import { mockBlogs } from "@/lib/mock-data"
import { Search, X, BookOpen, Bookmark } from "lucide-react"
import { useState, useRef, useEffect } from "react"
import { HighlightTooltip } from "../../highlight-tooltip"
import { BlogProtectionWrapper } from "../../blog-protection-wrapper"

export default function BlogReader() {
  const { state, dispatch } = useApp()
  const [selectedBlogId, setSelectedBlogId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedText, setSelectedText] = useState("")
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const blog = selectedBlogId ? mockBlogs.find((b) => b.id === selectedBlogId) : null
  const isBookmarked = blog ? state.userBookmarks.some((b) => b.blogId === blog.id) : false
  const currentBookmark = blog ? state.userBookmarks.find((b) => b.blogId === blog.id) : null

  const filteredBlogs = mockBlogs.filter(
    (b) =>
      b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.author.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleScroll = () => {
    if (scrollContainerRef.current && blog) {
      const scrollTop = scrollContainerRef.current.scrollTop
      const scrollHeight = scrollContainerRef.current.scrollHeight
      const clientHeight = scrollContainerRef.current.clientHeight

      const scrollPercentage = (scrollTop / (scrollHeight - clientHeight)) * 100
      const clampedPercentage = Math.min(100, Math.max(0, scrollPercentage))

      dispatch({ type: "SET_READING_POSITION", payload: clampedPercentage })

      // Auto-update bookmark position if bookmarked
      if (isBookmarked) {
        const visibleText = contentRef.current?.textContent?.substring(0, 50) || ""
        dispatch({
          type: "UPDATE_READING_POSITION",
          payload: {
            blogId: blog.id,
            position: clampedPercentage,
            text: visibleText,
          },
        })
      }
    }
  }

  useEffect(() => {
    if (selectedBlogId && scrollContainerRef.current && currentBookmark) {
      setTimeout(() => {
        if (scrollContainerRef.current) {
          const scrollHeight = scrollContainerRef.current.scrollHeight
          const clientHeight = scrollContainerRef.current.clientHeight
          const targetScroll = (currentBookmark.readingPosition / 100) * (scrollHeight - clientHeight)
          scrollContainerRef.current.scrollTop = targetScroll
          dispatch({ type: "SET_READING_POSITION", payload: currentBookmark.readingPosition })
        }
      }, 100)
    }
  }, [selectedBlogId, currentBookmark, dispatch])

  const handleTextSelection = () => {
    const text = window.getSelection()?.toString() || ""
    setSelectedText(text)

    if (text && contentRef.current) {
      const selection = window.getSelection()
      if (selection && selection.rangeCount > 0) {
        const range = selection.getRangeAt(0)
        const rect = range.getBoundingClientRect()
        setTooltipPos({
          x: rect.left + rect.width / 2 - 100,
          y: rect.top - 10,
        })
      }
    }
  }

  const handleHighlight = () => {
    if (!selectedText || !blog) return

    const newHighlight = {
      id: `hl-${Date.now()}`,
      blogId: blog.id,
      userId: state.currentUser?.id || "",
      text: selectedText,
      color: "yellow",
      createdAt: new Date().toISOString(),
    }

    dispatch({ type: "ADD_HIGHLIGHT", payload: newHighlight })
    setSelectedText("")
    setTooltipPos(null)
  }

  const handleConfusion = () => {
    if (!blog) return
    dispatch({
      type: "ADD_CONFUSION_MARK",
      payload: {
        id: `cm-${Date.now()}`,
        blogId: blog.id,
        blogTitle: blog.title,
        userId: state.currentUser?.id || "",
        userName: state.currentUser?.name || "",
        message: selectedText || "This section is confusing",
        createdAt: new Date().toISOString(),
      },
    })
    setSelectedText("")
    setTooltipPos(null)
  }

  const handleBookmarkToggle = () => {
    if (!blog) return

    if (isBookmarked) {
      dispatch({ type: "REMOVE_BOOKMARK", payload: blog.id })
    } else {
      dispatch({
        type: "ADD_BOOKMARK",
        payload: {
          blogId: blog.id,
          userId: state.currentUser?.id || "",
          createdAt: new Date().toISOString(),
          readingPosition: state.currentReadingPosition,
          readingPositionText: contentRef.current?.textContent?.substring(0, 50),
        },
      })
    }
  }

  if (blog) {
    return (
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 pb-6 border-b border-border">
          <div>
            <h1 className="text-3xl font-bold mb-2">{blog.title}</h1>
            <p className="text-muted-foreground">
              By {blog.author} • {blog.published}
            </p>
            {isBookmarked && (
              <div className="mt-2 flex items-center gap-2">
                <div className="w-32 h-1.5 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-300"
                    style={{ width: `${state.currentReadingPosition}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground">{Math.round(state.currentReadingPosition)}%</span>
              </div>
            )}
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleBookmarkToggle}
              className={`p-2 rounded-lg transition-colors ${
                isBookmarked ? "bg-primary text-primary-foreground" : "hover:bg-secondary"
              }`}
              title={isBookmarked ? "Remove bookmark" : "Add bookmark"}
            >
              <Bookmark size={24} fill={isBookmarked ? "currentColor" : "none"} />
            </button>
            <button onClick={() => setSelectedBlogId(null)} className="p-2 hover:bg-secondary rounded-lg">
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Content with Protection */}
        <BlogProtectionWrapper userName={state.currentUser?.name} disableSelection={true} disableRightClick={true}>
          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="flex-1 overflow-y-auto prose prose-lg max-w-none mb-6"
          >
            {/* Watermark */}
            <div className="fixed inset-0 pointer-events-none flex items-center justify-center opacity-10 z-0">
              <div className="text-6xl font-bold text-primary transform -rotate-45">{state.currentUser?.name}</div>
            </div>

            <p
              ref={contentRef}
              onMouseUp={handleTextSelection}
              className="text-lg leading-relaxed text-foreground relative z-10"
            >
              {blog.fullContent}
            </p>
          </div>
        </BlogProtectionWrapper>

        {/* Selection Tooltip */}
        <HighlightTooltip
          selectedText={selectedText}
          onHighlight={handleHighlight}
          onConfusing={handleConfusion}
          position={tooltipPos || undefined}
        />
      </div>
    )
  }

  return (
    <div className="grid md:grid-cols-4 gap-6 h-full">
      {/* Article List */}
      <div className="md:col-span-1 border border-border rounded-lg p-4 flex flex-col bg-card">
        <h2 className="text-lg font-bold mb-4">Articles</h2>

        <div className="mb-4">
          <Search className="absolute left-3 text-muted-foreground" size={18} />
          <Input
            placeholder="Search..."
            className="pl-10 bg-background"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex-1 overflow-y-auto space-y-2">
          {filteredBlogs.map((b) => (
            <button
              key={b.id}
              onClick={() => setSelectedBlogId(b.id)}
              className="w-full text-left p-3 rounded-lg hover:bg-secondary transition-colors text-sm"
            >
              <p className="font-semibold line-clamp-2">{b.title}</p>
              <p className="text-xs text-muted-foreground mt-1">{b.author}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Empty State */}
      <div className="md:col-span-3 flex items-center justify-center border border-dashed border-border rounded-lg">
        <div className="text-center">
          <BookOpen size={48} className="mx-auto mb-4 text-muted-foreground" />
          <p className="text-muted-foreground">Select an article to start reading</p>
        </div>
      </div>
    </div>
  )
}

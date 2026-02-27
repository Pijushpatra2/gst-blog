// "use client"
// import { useApp } from "../../app-provider"
// import { useRouter } from "next/navigation"
// import { Input } from "@/components/ui/input"
// import { mockBlogs, mockCategories } from "@/lib/mock-data"
// import { Lock, Search } from "lucide-react"
// import { useMemo } from "react"

// export default function BlogListPage() {
//   const { state, dispatch } = useApp()
//   const router = useRouter()

//   const filteredBlogs = useMemo(() => {
//     return mockBlogs.filter((blog) => {
//       const categoryMatch = state.selectedCategory === "All" || blog.category === state.selectedCategory
//       const searchMatch =
//         blog.title.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
//         blog.excerpt.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
//         blog.author.toLowerCase().includes(state.searchQuery.toLowerCase())
//       return categoryMatch && searchMatch
//     })
//   }, [state.selectedCategory, state.searchQuery])

//   return (
//     <div className="min-h-screen bg-background">
//       <div className="max-w-6xl mx-auto px-4 py-8">
//         <h1 className="text-4xl font-bold mb-8">All Articles</h1>

//         {/* Search Bar */}
//         <div className="mb-8">
//           <div className="relative">
//             <Search className="absolute left-3 top-3 text-muted-foreground" size={20} />
//             <Input
//               placeholder="Search articles..."
//               className="pl-10"
//               value={state.searchQuery}
//               onChange={(e) => dispatch({ type: "SET_SEARCH", payload: e.target.value })}
//             />
//           </div>
//         </div>

//         {/* Category Filter */}
//         <div className="mb-8">
//           <h3 className="text-sm font-semibold mb-3">Categories</h3>
//           <div className="flex flex-wrap gap-2">
//             {mockCategories.map((cat) => (
//               <button
//                 key={cat}
//                 onClick={() => dispatch({ type: "SET_CATEGORY", payload: cat })}
//                 className={`px-4 py-2 rounded-lg transition-colors ${
//                   state.selectedCategory === cat
//                     ? "bg-primary text-primary-foreground"
//                     : "bg-secondary text-foreground hover:bg-secondary/80"
//                 }`}
//               >
//                 {cat}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Blog List */}
//         <div className="space-y-4">
//           {filteredBlogs.length > 0 ? (
//             filteredBlogs.map((blog) => (
//               <div
//                 key={blog.id}
//                 className="border border-border rounded-lg p-6 hover:shadow-md transition-shadow cursor-pointer"
//                 onClick={() => {
//                   router.push(`/blog/${blog.id}`)
//                 }}
//               >
//                 <div className="flex gap-6">
//                   <div className="w-32 h-24 flex-shrink-0 bg-muted rounded overflow-hidden">
//                     <img
//                       src={blog.coverImage || "/placeholder.svg?height=100&width=128"}
//                       alt={blog.title}
//                       className="w-full h-full object-cover"
//                     />
//                   </div>
//                   <div className="flex-1">
//                     <div className="flex items-center gap-2 mb-2">
//                       <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">{blog.category}</span>
//                       {blog.premium && <Lock size={16} className="text-primary" />}
//                     </div>
//                     <h3 className="text-xl font-bold mb-2">{blog.title}</h3>
//                     <p className="text-muted-foreground mb-3">{blog.excerpt}</p>
//                     <div className="flex justify-between text-sm text-muted-foreground">
//                       <span>{blog.author}</span>
//                       <span>{blog.readTime} min read</span>
//                       <span>{blog.likes} likes</span>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))
//           ) : (
//             <div className="text-center py-12">
//               <p className="text-muted-foreground">No articles found matching your search.</p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }




"use client"
import { useApp } from "../../app-provider"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { mockBlogs, mockCategories } from "@/lib/mock-data"
import { 
  Lock, 
  Search, 
  Filter, 
  X, 
  Calendar, 
  Clock, 
  Eye, 
  ThumbsUp, 
  MessageSquare, 
  Bookmark, 
  TrendingUp,
  ChevronDown,
  Grid,
  List,
  Star,
  Zap,
  ArrowUpDown,
  BookOpen,
  Users,
  Hash,
  Sparkles
} from "lucide-react"
import { useMemo, useState } from "react"

export default function BlogListPage() {
  const { state, dispatch } = useApp()
  const router = useRouter()
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [sortBy, setSortBy] = useState<"latest" | "popular" | "trending">("latest")
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [showFilters, setShowFilters] = useState(false)

  const tags = ["GST Filing", "Compliance", "Tax Updates", "Case Study", "Beginner", "Advanced", "Q&A", "Legal"]

  const filteredBlogs = useMemo(() => {
    let blogs = mockBlogs.filter((blog) => {
      const categoryMatch = state.selectedCategory === "All" || blog.category === state.selectedCategory
      const searchMatch =
        blog.title.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        blog.excerpt.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        blog.author.toLowerCase().includes(state.searchQuery.toLowerCase())
      const tagMatch = selectedTags.length === 0 || selectedTags.some(tag => blog.tags?.includes(tag))
      return categoryMatch && searchMatch && tagMatch
    })

    // Sorting
    switch (sortBy) {
      case "popular":
        blogs.sort((a, b) => (b.likes || 0) - (a.likes || 0))
        break
      case "trending":
        blogs.sort((a, b) => (b.views || 0) - (a.views || 0))
        break
      case "latest":
      default:
        blogs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        break
    }

    return blogs
  }, [state.selectedCategory, state.searchQuery, selectedTags, sortBy])

  const toggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    )
  }

  const clearFilters = () => {
    dispatch({ type: "SET_CATEGORY", payload: "All" })
    dispatch({ type: "SET_SEARCH", payload: "" })
    setSelectedTags([])
    setSortBy("latest")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-3">Explore Our Articles</h1>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Discover {mockBlogs.length}+ expert-written articles on GST compliance, taxation, and business strategies
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium flex items-center gap-2">
                <Sparkles size={14} />
                {filteredBlogs.length} Articles
              </span>
            </div>
          </div>

          {/* Main Search Bar */}
          <div className="relative max-w-3xl mb-8">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
            <Input
              placeholder="Search articles, topics, or authors..."
              className="pl-12 pr-4 py-6 text-lg rounded-full border-2 border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20"
              value={state.searchQuery}
              onChange={(e) => dispatch({ type: "SET_SEARCH", payload: e.target.value })}
            />
            {state.searchQuery && (
              <Button
                variant="ghost"
                size="sm"
                className="absolute right-2 top-1/2 transform -translate-y-1/2"
                onClick={() => dispatch({ type: "SET_SEARCH", payload: "" })}
              >
                <X size={16} />
              </Button>
            )}
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-card border border-border rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-primary">{mockBlogs.length}</div>
              <div className="text-sm text-muted-foreground">Total Articles</div>
            </div>
            <div className="bg-card border border-border rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-primary">{mockCategories.length}</div>
              <div className="text-sm text-muted-foreground">Categories</div>
            </div>
            <div className="bg-card border border-border rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-primary">24</div>
              <div className="text-sm text-muted-foreground">Expert Authors</div>
            </div>
            <div className="bg-card border border-border rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-primary">98%</div>
              <div className="text-sm text-muted-foreground">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Sidebar - Filters */}
          <div className="lg:w-1/4">
            <div className="sticky top-24">
              {/* Filter Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Filter size={20} />
                  Filters
                </h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="text-muted-foreground hover:text-primary"
                >
                  Clear All
                </Button>
              </div>

              {/* Categories */}
              <div className="mb-8">
                <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
                  <BookOpen size={16} />
                  Categories
                </h3>
                <div className="space-y-2">
                  {mockCategories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => dispatch({ type: "SET_CATEGORY", payload: cat })}
                      className={`w-full text-left px-4 py-3 rounded-xl transition-all flex items-center justify-between ${
                        state.selectedCategory === cat
                          ? "bg-primary text-primary-foreground font-medium"
                          : "hover:bg-secondary/50 text-foreground"
                      }`}
                    >
                      <span>{cat}</span>
                      <span className="text-xs opacity-70">{mockBlogs.filter(b => b.category === cat).length}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div className="mb-8">
                <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
                  <Hash size={16} />
                  Popular Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                        selectedTags.includes(tag)
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-foreground hover:bg-secondary/80"
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Authors */}
              <div className="mb-8">
                <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
                  <Users size={16} />
                  Popular Authors
                </h3>
                <div className="space-y-3">
                  {Array.from(new Set(mockBlogs.map(b => b.author))).slice(0, 4).map((author) => (
                    <div key={author} className="flex items-center gap-3 p-3 rounded-xl hover:bg-secondary/50 cursor-pointer">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Users size={18} className="text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">{author}</div>
                        <div className="text-xs text-muted-foreground">
                          {mockBlogs.filter(b => b.author === author).length} articles
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Featured Article */}
              <div className="bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 rounded-2xl p-5 mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Star size={16} className="text-amber-500" />
                  <span className="text-sm font-semibold">Featured Pick</span>
                </div>
                <h4 className="font-bold mb-2">GST 2024: Complete Guide</h4>
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                  Everything you need to know about the latest GST updates and compliance requirements.
                </p>
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full"
                  onClick={() => router.push("/blog/featured")}
                >
                  Read Now
                </Button>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:w-3/4">
            {/* Controls Bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 p-4 bg-card rounded-2xl border border-border">
              <div className="flex items-center gap-4">
                <div className="text-sm font-medium text-muted-foreground">
                  Showing <span className="text-primary font-bold">{filteredBlogs.length}</span> articles
                </div>
                {selectedTags.length > 0 && (
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">Tags:</span>
                    {selectedTags.map(tag => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm flex items-center gap-1"
                      >
                        {tag}
                        <button onClick={() => toggleTag(tag)} className="hover:text-primary-foreground">
                          <X size={12} />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-4">
                {/* Sort Options */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="appearance-none bg-transparent border border-border rounded-lg px-4 py-2 pl-10 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary cursor-pointer"
                  >
                    <option value="latest">Latest First</option>
                    <option value="popular">Most Popular</option>
                    <option value="trending">Trending</option>
                  </select>
                  <ArrowUpDown className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
                </div>

                {/* View Toggle */}
                <div className="flex border border-border rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 ${viewMode === "grid" ? "bg-primary text-primary-foreground" : "bg-transparent"}`}
                  >
                    <Grid size={20} />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 ${viewMode === "list" ? "bg-primary text-primary-foreground" : "bg-transparent"}`}
                  >
                    <List size={20} />
                  </button>
                </div>
              </div>
            </div>

            {/* Articles Grid/List */}
            {filteredBlogs.length > 0 ? (
              viewMode === "grid" ? (
                // Grid View
                <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
                  {filteredBlogs.map((blog) => (
                    <article
                      key={blog.id}
                      className="group cursor-pointer"
                      onClick={() => router.push(`/blog/${blog.id}`)}
                    >
                      <div className="bg-card border-2 border-border rounded-2xl overflow-hidden hover:shadow-xl hover:border-primary/50 transition-all duration-300 h-full flex flex-col">
                        {/* Image */}
                        <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-primary/10 to-secondary">
                          <img
                            src={blog.coverImage || "/placeholder.svg"}
                            alt={blog.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute top-3 left-3 flex gap-2">
                            <span className="px-3 py-1 rounded-full bg-background/90 backdrop-blur-sm text-sm font-semibold">
                              {blog.category}
                            </span>
                            {blog.premium && (
                              <span className="px-3 py-1 rounded-full bg-amber-500/90 backdrop-blur-sm text-amber-900 text-sm font-semibold flex items-center gap-1">
                                <Lock size={12} />
                                Premium
                              </span>
                            )}
                          </div>
                          {blog.featured && (
                            <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-primary/90 backdrop-blur-sm text-primary-foreground text-sm font-semibold">
                              Featured
                            </div>
                          )}
                        </div>

                        {/* Content */}
                        <div className="p-6 flex-1 flex flex-col">
                          <div className="flex items-center gap-3 mb-3 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar size={14} />
                              {blog.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock size={14} />
                              {blog.readTime} min
                            </span>
                          </div>

                          <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                            {blog.title}
                          </h3>

                          <p className="text-muted-foreground mb-4 line-clamp-3 flex-1">
                            {blog.excerpt}
                          </p>

                          {/* Stats */}
                          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                            <span className="flex items-center gap-1">
                              <Eye size={14} />
                              {blog.views || "1.2K"}
                            </span>
                            <span className="flex items-center gap-1">
                              <ThumbsUp size={14} />
                              {blog.likes || "245"}
                            </span>
                            <span className="flex items-center gap-1">
                              <MessageSquare size={14} />
                              {blog.comments || "42"}
                            </span>
                          </div>

                          {/* Footer */}
                          <div className="flex items-center justify-between pt-4 border-t border-border">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                <Users size={18} className="text-primary" />
                              </div>
                              <div>
                                <div className="font-medium">{blog.author}</div>
                                <div className="text-xs text-muted-foreground">Expert Contributor</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 w-8 p-0"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  // Handle bookmark
                                }}
                              >
                                <Bookmark size={16} />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                // List View
                <div className="space-y-6">
                  {filteredBlogs.map((blog) => (
                    <article
                      key={blog.id}
                      className="group cursor-pointer"
                      onClick={() => router.push(`/blog/${blog.id}`)}
                    >
                      <div className="flex flex-col md:flex-row gap-6 p-6 bg-card border-2 border-border rounded-2xl hover:shadow-xl hover:border-primary/50 transition-all duration-300">
                        {/* Image */}
                        <div className="md:w-1/3">
                          <div className="aspect-[16/9] rounded-xl overflow-hidden bg-gradient-to-br from-primary/10 to-secondary">
                            <img
                              src={blog.coverImage || "/placeholder.svg"}
                              alt={blog.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                        </div>

                        {/* Content */}
                        <div className="md:w-2/3">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                              {blog.category}
                            </span>
                            {blog.premium && (
                              <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 text-sm flex items-center gap-1">
                                <Lock size={12} />
                                Premium
                              </span>
                            )}
                            {blog.featured && (
                              <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-sm font-medium">
                                <Zap size={12} className="inline mr-1" />
                                Featured
                              </span>
                            )}
                          </div>

                          <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                            {blog.title}
                          </h3>

                          <p className="text-muted-foreground mb-4 line-clamp-2">
                            {blog.excerpt}
                          </p>

                          {/* Stats and Info */}
                          <div className="flex flex-wrap items-center justify-between gap-4">
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Calendar size={14} />
                                {blog.date}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock size={14} />
                                {blog.readTime} min read
                              </span>
                              <span className="flex items-center gap-1">
                                <Eye size={14} />
                                {blog.views || "1.2K"} views
                              </span>
                            </div>

                            <div className="flex items-center gap-4">
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                  <Users size={16} className="text-primary" />
                                </div>
                                <span className="font-medium">{blog.author}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-8 w-8 p-0"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    // Handle bookmark
                                  }}
                                >
                                  <Bookmark size={16} />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-8 w-8 p-0"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    // Handle like
                                  }}
                                >
                                  <ThumbsUp size={16} />
                                  <span className="ml-1 text-xs">{blog.likes}</span>
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )
            ) : (
              // No Results State
              <div className="text-center py-16">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Search size={32} className="text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-3">No articles found</h3>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  Try adjusting your search or filters to find what you're looking for.
                </p>
                <Button onClick={clearFilters}>Clear All Filters</Button>
              </div>
            )}

            {/* Load More Button */}
            {filteredBlogs.length > 0 && (
              <div className="text-center mt-12">
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-full px-8"
                  onClick={() => {
                    // Load more functionality
                  }}
                >
                  Load More Articles
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-16 mb-8">
          <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl border border-primary/20 p-8 text-center">
            <div className="max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold mb-3">Stay Updated with GST</h3>
              <p className="text-muted-foreground mb-6">
                Subscribe to our newsletter and get the latest GST updates delivered directly to your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1"
                />
                <Button className="gap-2">
                  <Sparkles size={16} />
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
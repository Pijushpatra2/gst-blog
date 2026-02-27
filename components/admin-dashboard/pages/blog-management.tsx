// "use client"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { mockBlogs } from "@/lib/mock-data"
// import { Edit, Trash2, Plus, Eye } from "lucide-react"
// import { useState } from "react"
// import BlogEditPage from "./blog-edit-page"
// import BlogViewPage from "./blog-view-page"

// export default function BlogManagement() {
//   const [editingBlog, setEditingBlog] = useState<string | null>(null)
//   const [viewingBlog, setViewingBlog] = useState<string | null>(null)
//   const [showNewForm, setShowNewForm] = useState(false)
//   const [currentPage, setCurrentPage] = useState<"list" | "edit" | "new" | "view">("list")
//   const [blogs, setBlogs] = useState(mockBlogs)
//   const [searchTerm, setSearchTerm] = useState("")

//   const handleDelete = (id: string) => {
//     const blog = blogs.find((b) => b.id === id)
//     if (confirm(`Delete "${blog?.title}"?`)) {
//       setBlogs(blogs.filter((b) => b.id !== id))
//       alert("Blog deleted successfully!")
//     }
//   }

//   const handleEditClick = (id: string) => {
//     setEditingBlog(id)
//     setCurrentPage("edit")
//   }

//   const handleViewClick = (id: string) => {
//     setViewingBlog(id)
//     setCurrentPage("view")
//   }

//   const handleNewBlogClick = () => {
//     setCurrentPage("new")
//     setEditingBlog(null)
//   }

//   const filteredBlogs = blogs.filter(
//     (blog) =>
//       blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       blog.author.toLowerCase().includes(searchTerm.toLowerCase()),
//   )

//   if (currentPage === "edit" || currentPage === "new") {
//     return (
//       <BlogEditPage
//         blogId={editingBlog || undefined}
//         onBack={() => {
//           setCurrentPage("list")
//           setEditingBlog(null)
//         }}
//       />
//     )
//   }

//   if (currentPage === "view") {
//     return (
//       <BlogViewPage
//         blogId={viewingBlog || ""}
//         onBack={() => {
//           setCurrentPage("list")
//           setViewingBlog(null)
//         }}
//       />
//     )
//   }

//   return (
//     <div>
//       <div className="flex items-center justify-between mb-8">
//         <h1 className="text-3xl font-bold">Blog Management</h1>
//         <Button onClick={handleNewBlogClick} className="gap-2">
//           <Plus size={20} />
//           New Blog
//         </Button>
//       </div>

//       <div className="mb-6">
//         <Input
//           placeholder="Search blogs by title or author..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="bg-card"
//         />
//       </div>

//       <div className="border border-border rounded-lg overflow-hidden">
//         <table className="w-full">
//           <thead className="bg-secondary border-b border-border">
//             <tr>
//               <th className="px-6 py-3 text-left text-sm font-semibold">Title</th>
//               <th className="px-6 py-3 text-left text-sm font-semibold">Author</th>
//               <th className="px-6 py-3 text-left text-sm font-semibold">Category</th>
//               <th className="px-6 py-3 text-left text-sm font-semibold">Premium</th>
//               <th className="px-6 py-3 text-left text-sm font-semibold">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filteredBlogs.length > 0 ? (
//               filteredBlogs.map((blog) => (
//                 <tr key={blog.id} className="border-b border-border hover:bg-secondary/30">
//                   <td className="px-6 py-3 text-sm font-semibold">{blog.title}</td>
//                   <td className="px-6 py-3 text-sm">{blog.author}</td>
//                   <td className="px-6 py-3 text-sm">
//                     <span className="bg-primary/20 text-primary px-3 py-1 rounded text-xs font-semibold">
//                       {blog.category}
//                     </span>
//                   </td>
//                   <td className="px-6 py-3 text-sm">
//                     <span className={blog.premium ? "text-yellow-600 font-semibold" : "text-muted-foreground"}>
//                       {blog.premium ? "Yes" : "No"}
//                     </span>
//                   </td>
//                   <td className="px-6 py-3 text-sm flex gap-2">
//                     <button
//                       onClick={() => handleViewClick(blog.id)}
//                       className="p-2 text-green-500 hover:bg-green-100 rounded"
//                       title="View Blog"
//                     >
//                       <Eye size={18} />
//                     </button>
//                     <button
//                       onClick={() => handleEditClick(blog.id)}
//                       className="p-2 text-blue-500 hover:bg-blue-100 rounded"
//                       title="Edit Blog"
//                     >
//                       <Edit size={18} />
//                     </button>
//                     <button onClick={() => handleDelete(blog.id)} className="p-2 text-red-500 hover:bg-red-100 rounded" title="Delete Blog">
//                       <Trash2 size={18} />
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan={5} className="px-6 py-8 text-center text-muted-foreground">
//                   No blogs found
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   )
// }







"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Edit, Trash2, Plus, Eye } from "lucide-react"
import { useState, useEffect } from "react"
import BlogEditPage from "./blog-edit-page"
import BlogViewPage from "./blog-view-page"
import { getAllBlogs } from "@/lib/api/blogs"

interface Blog {
  blog_id: number;
  title: string;
  slug: string;
  content_html: string;
  content_text: string;
  summary?: string;
  status: "draft" | "published";
  created_at: string;
  updated_at: string;
  admin_id: number;
}

export default function BlogManagement() {
  const [editingBlog, setEditingBlog] = useState<string | null>(null)
  const [viewingBlog, setViewingBlog] = useState<string | null>(null)
  const [showNewForm, setShowNewForm] = useState(false)
  const [currentPage, setCurrentPage] = useState<"list" | "edit" | "new" | "view">("list")
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Fetch blogs on component mount
  useEffect(() => {
    fetchBlogs()
  }, [])

  const fetchBlogs = async () => {
    try {
      setLoading(true)
      const response = await getAllBlogs()
      if (response.success) {
        setBlogs(response.blogs)
      } else {
        setError(response.message)
      }
    } catch (err: any) {
      setError(err.message || "Failed to fetch blogs")
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: number) => {
    const blog = blogs.find((b) => b.blog_id === id)
    if (confirm(`Delete "${blog?.title}"?`)) {
      try {
        // You'll need to implement the delete API endpoint
        // const response = await deleteBlog(id)
        // if (response.success) {
        //   setBlogs(blogs.filter((b) => b.blog_id !== id))
        //   alert("Blog deleted successfully!")
        // }
        
        // For now, just remove from local state (until delete API is implemented)
        setBlogs(blogs.filter((b) => b.blog_id !== id))
        alert("Blog deleted successfully!")
      } catch (err: any) {
        alert("Failed to delete blog: " + err.message)
      }
    }
  }

  const handleEditClick = (id: number) => {
    setEditingBlog(id.toString())
    setCurrentPage("edit")
  }

// In your BlogManagement component, update the view handler:
const handleViewClick = (id: number) => {
  setViewingBlog(id.toString())
  setCurrentPage("view")
}

  const handleNewBlogClick = () => {
    setCurrentPage("new")
    setEditingBlog(null)
  }

  // Format date helper
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const filteredBlogs = blogs.filter(
    (blog) =>
      blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.status.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (currentPage === "edit" || currentPage === "new") {
    return (
      <BlogEditPage
        blogId={editingBlog || undefined}
        onBack={() => {
          setCurrentPage("list")
          setEditingBlog(null)
          fetchBlogs() // Refresh the list
        }}
      />
    )
  }

  if (currentPage === "view") {
    return (
      <BlogViewPage
        blogId={viewingBlog || ""}
        onBack={() => {
          setCurrentPage("list")
          setViewingBlog(null)
        }}
      />
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading blogs...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center text-red-500">
          <p className="text-lg font-semibold mb-2">Error</p>
          <p>{error}</p>
          <Button onClick={fetchBlogs} className="mt-4">
            Try Again
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Blog Management</h1>
        <Button onClick={handleNewBlogClick} className="gap-2">
          <Plus size={20} />
          New Blog
        </Button>
      </div>

      <div className="mb-6">
        <Input
          placeholder="Search blogs by title or status..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-card"
        />
      </div>

      <div className="border border-border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-secondary border-b border-border">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">Title</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Status</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">File Type</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Created</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBlogs.length > 0 ? (
              filteredBlogs.map((blog) => (
                <tr key={blog.blog_id} className="border-b border-border hover:bg-secondary/30">
                  <td className="px-6 py-3 text-sm font-semibold">{blog.title}</td>
                  <td className="px-6 py-3 text-sm">
                    <span className={`px-3 py-1 rounded text-xs font-semibold ${
                      blog.status === 'published' 
                        ? 'bg-green-500/20 text-green-500' 
                        : 'bg-yellow-500/20 text-yellow-500'
                    }`}>
                      {blog.status}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-sm">
                    <span className="bg-primary/20 text-primary px-3 py-1 rounded text-xs font-semibold uppercase">
                      {blog.file_type}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-sm text-muted-foreground">
                    {formatDate(blog.created_at)}
                  </td>
                  <td className="px-6 py-3 text-sm flex gap-2">
                    <button
                      onClick={() => handleViewClick(blog.blog_id)}
                      className="p-2 text-green-500 hover:bg-green-500/10 rounded transition-colors"
                      title="View Blog"
                    >
                      <Eye size={18} />
                    </button>
                    <button
                      onClick={() => handleEditClick(blog.blog_id)}
                      className="p-2 text-blue-500 hover:bg-blue-500/10 rounded transition-colors"
                      title="Edit Blog"
                    >
                      <Edit size={18} />
                    </button>
                    <button 
                      onClick={() => handleDelete(blog.blog_id)} 
                      className="p-2 text-red-500 hover:bg-red-500/10 rounded transition-colors" 
                      title="Delete Blog"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-muted-foreground">
                  {searchTerm ? "No blogs found matching your search" : "No blogs available"}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Summary stats */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="bg-secondary/30 rounded-lg p-4">
          <p className="text-sm text-muted-foreground">Total Blogs</p>
          <p className="text-2xl font-bold">{blogs.length}</p>
        </div>
        <div className="bg-secondary/30 rounded-lg p-4">
          <p className="text-sm text-muted-foreground">Published</p>
          <p className="text-2xl font-bold text-green-500">
            {blogs.filter(b => b.status === 'published').length}
          </p>
        </div>
        <div className="bg-secondary/30 rounded-lg p-4">
          <p className="text-sm text-muted-foreground">Drafts</p>
          <p className="text-2xl font-bold text-yellow-500">
            {blogs.filter(b => b.status === 'draft').length}
          </p>
        </div>
      </div>
    </div>
  )
}
// // "use client"
// // import { Button } from "@/components/ui/button"
// // import { mockBlogs } from "@/lib/mock-data"
// // import { ArrowLeft, Bookmark, Heart, Share2, Calendar, User, Tag } from "lucide-react"

// // interface BlogViewPageProps {
// //   blogId: string
// //   onBack: () => void
// // }

// // export default function BlogViewPage({ blogId, onBack }: BlogViewPageProps) {
// //   const blog = mockBlogs.find((b) => b.id === blogId)

// //   if (!blog) {
// //     return (
// //       <div className="max-w-4xl mx-auto">
// //         <button onClick={onBack} className="flex items-center gap-2 text-primary hover:underline mb-8">
// //           <ArrowLeft size={20} />
// //           Back to Blogs
// //         </button>
// //         <p className="text-center text-muted-foreground">Blog not found</p>
// //       </div>
// //     )
// //   }

// //   return (
// //     <div className="max-w-4xl mx-auto">
// //       {/* Back Button */}
// //       <button onClick={onBack} className="flex items-center gap-2 text-primary hover:underline mb-8">
// //         <ArrowLeft size={20} />
// //         Back to Blogs
// //       </button>

// //       {/* Blog Header */}
// //       <article className="mb-12">
// //         {/* Title */}
// //         <h1 className="text-4xl font-bold mb-6 text-balance">{blog.title}</h1>

// //         {/* Meta Information */}
// //         <div className="flex flex-wrap gap-6 mb-8 pb-8 border-b border-border">
// //           <div className="flex items-center gap-2 text-muted-foreground">
// //             <User size={18} />
// //             <span>{blog.author}</span>
// //           </div>
// //           <div className="flex items-center gap-2 text-muted-foreground">
// //             <Calendar size={18} />
// //             <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
// //           </div>
// //           <div className="flex items-center gap-2 text-muted-foreground">
// //             <Tag size={18} />
// //             <span className="bg-primary/20 text-primary px-3 py-1 rounded text-xs font-semibold">{blog.category}</span>
// //           </div>
// //           {blog.premium && (
// //             <div className="flex items-center gap-2 text-yellow-600 font-semibold">
// //               <Tag size={18} />
// //               <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded text-xs font-semibold">Premium</span>
// //             </div>
// //           )}
// //         </div>

// //         {/* Action Buttons */}
// //         <div className="flex gap-4 mb-12">
// //           <Button variant="outline" className="gap-2">
// //             <Heart size={20} />
// //             Like
// //           </Button>
// //           <Button variant="outline" className="gap-2">
// //             <Bookmark size={20} />
// //             Bookmark
// //           </Button>
// //           <Button variant="outline" className="gap-2">
// //             <Share2 size={20} />
// //             Share
// //           </Button>
// //         </div>

// //         {/* Blog Content */}
// //         <div className="prose prose-sm dark:prose-invert max-w-none mb-12">
// //           <p className="text-lg leading-relaxed text-foreground whitespace-pre-wrap">{blog.content}</p>
// //         </div>

// //         {/* Blog Stats */}
// //         <div className="grid grid-cols-3 gap-4 p-6 bg-secondary rounded-lg">
// //           <div className="text-center">
// //             <p className="text-2xl font-bold text-primary">{blog.readTime}</p>
// //             <p className="text-sm text-muted-foreground">Read Time</p>
// //           </div>
// //           <div className="text-center">
// //             <p className="text-2xl font-bold text-primary">{Math.floor(Math.random() * 1000)}</p>
// //             <p className="text-sm text-muted-foreground">Views</p>
// //           </div>
// //           <div className="text-center">
// //             <p className="text-2xl font-bold text-primary">{Math.floor(Math.random() * 200)}</p>
// //             <p className="text-sm text-muted-foreground">Engagement</p>
// //           </div>
// //         </div>
// //       </article>
// //     </div>
// //   )
// // }



// // frontend\components\admin-dashboard\pages\blog-view-page.tsx
// "use client"

// import { Button } from "@/components/ui/button"
// import { ArrowLeft, Bookmark, Heart, Share2, Calendar, User, Tag, FileText } from "lucide-react"
// import { useState, useEffect } from "react"
// import { getBlogById } from "@/lib/api/blogs"

// interface Blog {
//   blog_id: number
//   title: string
//   slug: string
//   content: string
//   summary?: string
//   file_path: string
//   file_type: "pdf" | "docx"
//   status: "draft" | "published"
//   created_at: string
//   updated_at: string
//   admin_id: number
// }

// interface BlogViewPageProps {
//   blogId: string
//   onBack: () => void
// }

// export default function BlogViewPage({ blogId, onBack }: BlogViewPageProps) {
//   const [blog, setBlog] = useState<Blog | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)

//   useEffect(() => {
//     fetchBlog()
//   }, [blogId])

//   const fetchBlog = async () => {
//     try {
//       setLoading(true)
//       setError(null)
//       console.log('Fetching blog with ID:', blogId)
      
//       const response = await getBlogById(Number(blogId))
//       console.log('Blog response:', response)
      
//       if (response.success) {
//         setBlog(response.blog)
//       } else {
//         setError(response.message || 'Failed to fetch blog')
//       }
//     } catch (err: any) {
//       console.error('Error fetching blog:', err)
//       setError(err.message || 'Failed to fetch blog')
//     } finally {
//       setLoading(false)
//     }
//   }

//   // Format date helper
//   const formatDate = (dateString: string) => {
//     return new Date(dateString).toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'long',
//       day: 'numeric'
//     })
//   }

//   // Calculate read time (rough estimate: 200 words per minute)
//   const calculateReadTime = (content: string) => {
//     const wordsPerMinute = 200
//     const wordCount = content.trim().split(/\s+/).length
//     const readTime = Math.ceil(wordCount / wordsPerMinute)
//     return `${readTime} min read`
//   }

//   if (loading) {
//     return (
//       <div className="max-w-4xl mx-auto">
//         <button onClick={onBack} className="flex items-center gap-2 text-primary hover:underline mb-8">
//           <ArrowLeft size={20} />
//           Back to Blogs
//         </button>
//         <div className="flex items-center justify-center min-h-[400px]">
//           <div className="text-center">
//             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
//             <p className="text-muted-foreground">Loading blog...</p>
//           </div>
//         </div>
//       </div>
//     )
//   }

//   if (error || !blog) {
//     return (
//       <div className="max-w-4xl mx-auto">
//         <button onClick={onBack} className="flex items-center gap-2 text-primary hover:underline mb-8">
//           <ArrowLeft size={20} />
//           Back to Blogs
//         </button>
//         <div className="text-center py-12">
//           <p className="text-red-500 mb-4">{error || "Blog not found"}</p>
//           <Button onClick={onBack} variant="outline">
//             Return to Blog List
//           </Button>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="max-w-4xl mx-auto">
//       {/* Back Button */}
//       <button onClick={onBack} className="flex items-center gap-2 text-primary hover:underline mb-8">
//         <ArrowLeft size={20} />
//         Back to Blogs
//       </button>

//       {/* Blog Header */}
//       <article className="mb-12">
//         {/* Title */}
//         <h1 className="text-4xl font-bold mb-6 text-balance">{blog.title}</h1>

//         {/* Meta Information */}
//         <div className="flex flex-wrap gap-6 mb-8 pb-8 border-b border-border">
//           <div className="flex items-center gap-2 text-muted-foreground">
//             <User size={18} />
//             <span>Admin #{blog.admin_id}</span>
//           </div>
//           <div className="flex items-center gap-2 text-muted-foreground">
//             <Calendar size={18} />
//             <span>{formatDate(blog.created_at)}</span>
//           </div>
//           <div className="flex items-center gap-2 text-muted-foreground">
//             <FileText size={18} />
//             <span className="bg-primary/20 text-primary px-3 py-1 rounded text-xs font-semibold uppercase">
//               {blog.file_type}
//             </span>
//           </div>
//           <div className="flex items-center gap-2">
//             <Tag size={18} />
//             <span className={`px-3 py-1 rounded text-xs font-semibold ${
//               blog.status === 'published' 
//                 ? 'bg-green-500/20 text-green-500' 
//                 : 'bg-yellow-500/20 text-yellow-500'
//             }`}>
//               {blog.status}
//             </span>
//           </div>
//         </div>

//         {/* Action Buttons */}
//         <div className="flex gap-4 mb-12">
//           <Button variant="outline" className="gap-2">
//             <Heart size={20} />
//             Like
//           </Button>
//           <Button variant="outline" className="gap-2">
//             <Bookmark size={20} />
//             Bookmark
//           </Button>
//           <Button variant="outline" className="gap-2">
//             <Share2 size={20} />
//             Share
//           </Button>
//         </div>

//         {/* Blog Content */}
//         <div className="prose prose-sm dark:prose-invert max-w-none mb-12">
//           {blog.summary && (
//             <div className="mb-6 p-4 bg-secondary/30 rounded-lg italic text-muted-foreground border-l-4 border-primary">
//               {blog.summary}
//             </div>
//           )}
//           <div className="text-lg leading-relaxed text-foreground whitespace-pre-wrap">
//             {blog.content}
//           </div>
//         </div>

//         {/* Blog Stats */}
//         <div className="grid grid-cols-3 gap-4 p-6 bg-secondary rounded-lg">
//           <div className="text-center">
//             <p className="text-2xl font-bold text-primary">{calculateReadTime(blog.content)}</p>
//             <p className="text-sm text-muted-foreground">Read Time</p>
//           </div>
//           <div className="text-center">
//             <p className="text-2xl font-bold text-primary">
//               {new Date(blog.updated_at).toLocaleDateString()}
//             </p>
//             <p className="text-sm text-muted-foreground">Last Updated</p>
//           </div>
//           <div className="text-center">
//             <p className="text-2xl font-bold text-primary uppercase">{blog.file_type}</p>
//             <p className="text-sm text-muted-foreground">File Type</p>
//           </div>
//         </div>

//         {/* Original File Link */}
//         {blog.file_path && (
//           <div className="mt-6 text-center">
//             <a 
//               href={blog.file_path} 
//               target="_blank" 
//               rel="noopener noreferrer"
//               className="text-primary hover:underline text-sm"
//             >
//               View original {blog.file_type.toUpperCase()} file
//             </a>
//           </div>
//         )}
//       </article>
//     </div>
//   )
// }



"use client";

import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Bookmark,
  Heart,
  Share2,
  Calendar,
  User,
  Tag,
  FileText,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useState, useEffect } from "react";
import { getBlogById } from "@/lib/api/blogs";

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

interface BlogResponse {
  success: boolean;
  message: string;
  blog: Blog;
  file?: any;
  sections?: any[];
  images?: any[];
  tables?: any[];
  links?: any[];
}

interface BlogViewPageProps {
  blogId: string;
  onBack: () => void;
}

export default function BlogViewPage({ blogId, onBack }: BlogViewPageProps) {
  const [blog, setBlog] = useState<Blog | null>(null);

  const [fileData, setFileData] = useState<any>(null);
  const [sections, setSections] = useState<any[]>([]);
  const [images, setImages] = useState<any[]>([]);
  const [tables, setTables] = useState<any[]>([]);
  const [links, setLinks] = useState<any[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [showExtraData, setShowExtraData] = useState(false);

  useEffect(() => {
    fetchBlog();
  }, [blogId]);

  const fetchBlog = async () => {
    try {
      setLoading(true);
      setError(null);

      const response: BlogResponse = await getBlogById(Number(blogId));

      if (response.success) {
        setBlog(response.blog);

        setFileData(response.file || null);
        setSections(response.sections || []);
        setImages(response.images || []);
        setTables(response.tables || []);
        setLinks(response.links || []);
      } else {
        setError(response.message || "Failed to fetch blog");
      }
    } catch (err: any) {
      console.error("Error fetching blog:", err);
      setError(err.message || "Failed to fetch blog");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const calculateReadTime = (content: string) => {
    const wordsPerMinute = 200;
    const wordCount = content.trim().split(/\s+/).length;
    const readTime = Math.ceil(wordCount / wordsPerMinute);
    return `${readTime} min read`;
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-primary hover:underline mb-8">
          <ArrowLeft size={20} />
          Back to Blogs
        </button>

        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading blog...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-primary hover:underline mb-8">
          <ArrowLeft size={20} />
          Back to Blogs
        </button>

        <div className="text-center py-12">
          <p className="text-red-500 mb-4">{error || "Blog not found"}</p>
          <Button onClick={onBack} variant="outline">
            Return to Blog List
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back Button */}
      <button onClick={onBack} className="flex items-center gap-2 text-primary hover:underline mb-8">
        <ArrowLeft size={20} />
        Back to Blogs
      </button>

      <article className="mb-12">
        {/* Title */}
        <h1 className="text-4xl font-bold mb-6 text-balance">{blog.title}</h1>

        {/* Meta */}
        <div className="flex flex-wrap gap-6 mb-8 pb-8 border-b border-border">
          <div className="flex items-center gap-2 text-muted-foreground">
            <User size={18} />
            <span>Admin #{blog.admin_id}</span>
          </div>

          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar size={18} />
            <span>{formatDate(blog.created_at)}</span>
          </div>

          <div className="flex items-center gap-2 text-muted-foreground">
            <FileText size={18} />
            <span className="bg-primary/20 text-primary px-3 py-1 rounded text-xs font-semibold uppercase">
              {fileData?.file_type || "N/A"}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Tag size={18} />
            <span
              className={`px-3 py-1 rounded text-xs font-semibold ${
                blog.status === "published"
                  ? "bg-green-500/20 text-green-500"
                  : "bg-yellow-500/20 text-yellow-500"
              }`}
            >
              {blog.status}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mb-12">
          <Button variant="outline" className="gap-2">
            <Heart size={20} />
            Like
          </Button>
          <Button variant="outline" className="gap-2">
            <Bookmark size={20} />
            Bookmark
          </Button>
          <Button variant="outline" className="gap-2">
            <Share2 size={20} />
            Share
          </Button>
        </div>

        {/* Summary */}
        {blog.summary && (
          <div className="mb-8 p-4 bg-secondary/30 rounded-lg italic text-muted-foreground border-l-4 border-primary">
            {blog.summary}
          </div>
        )}

        {/* ✅ Blog Content Rendered as Real HTML */}
        <div className="prose prose-lg dark:prose-invert max-w-none mb-12">
          <div dangerouslySetInnerHTML={{ __html: blog.content_html }} />
        </div>

        {/* Blog Stats */}
        <div className="grid grid-cols-3 gap-4 p-6 bg-secondary rounded-lg">
          <div className="text-center">
            <p className="text-2xl font-bold text-primary">{calculateReadTime(blog.content_text)}</p>
            <p className="text-sm text-muted-foreground">Read Time</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-primary">
              {new Date(blog.updated_at).toLocaleDateString()}
            </p>
            <p className="text-sm text-muted-foreground">Last Updated</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-primary uppercase">
              {fileData?.file_type || "N/A"}
            </p>
            <p className="text-sm text-muted-foreground">File Type</p>
          </div>
        </div>

        {/* Original File */}
        {fileData?.file_path && (
          <div className="mt-6 text-center">
            <a
              href={`http://localhost:5000/${fileData.file_path}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline text-sm"
            >
              View original file
            </a>
          </div>
        )}

        {/* ✅ Extra Extracted Data Collapsible */}
        <div className="mt-10">
          <button
            onClick={() => setShowExtraData(!showExtraData)}
            className="w-full flex items-center justify-between bg-card border border-border px-5 py-4 rounded-lg hover:bg-secondary transition"
          >
            <span className="font-semibold text-sm">
              Extracted Data (Sections / Tables / Images / Links)
            </span>

            {showExtraData ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>

          {showExtraData && (
            <div className="mt-4 space-y-4">
              <div className="p-4 bg-secondary/30 rounded-lg">
                <p className="text-sm font-semibold mb-2">Sections</p>
                <p className="text-xs text-muted-foreground">{sections.length} sections found</p>
              </div>

              <div className="p-4 bg-secondary/30 rounded-lg">
                <p className="text-sm font-semibold mb-2">Images</p>
                <p className="text-xs text-muted-foreground">{images.length} images extracted</p>
              </div>

              <div className="p-4 bg-secondary/30 rounded-lg">
                <p className="text-sm font-semibold mb-2">Tables</p>
                <p className="text-xs text-muted-foreground">{tables.length} tables extracted</p>
              </div>

              <div className="p-4 bg-secondary/30 rounded-lg">
                <p className="text-sm font-semibold mb-2">Links</p>
                <p className="text-xs text-muted-foreground">{links.length} links extracted</p>
              </div>

              <div className="p-4 bg-secondary/30 rounded-lg">
                <p className="text-sm font-semibold mb-2">Plain Text (Search Version)</p>
                <div className="text-xs text-muted-foreground max-h-48 overflow-y-auto whitespace-pre-wrap border border-border p-3 rounded-lg bg-background">
                  {blog.content_text}
                </div>
              </div>
            </div>
          )}
        </div>
      </article>
    </div>
  );
}

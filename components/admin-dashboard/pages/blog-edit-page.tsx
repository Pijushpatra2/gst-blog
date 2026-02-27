// "use client"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { mockBlogs } from "@/lib/mock-data"
// import { ArrowLeft, Save } from "lucide-react"
// import { useState } from "react"

// interface BlogEditPageProps {
//   blogId?: string
//   onBack?: () => void
// }

// export default function BlogEditPage({ blogId, onBack }: BlogEditPageProps) {
//   const blog = blogId ? mockBlogs.find((b) => b.id === blogId) : null

//   const [formData, setFormData] = useState({
//     title: blog?.title || "",
//     author: blog?.author || "",
//     category: blog?.category || "",
//     excerpt: blog?.excerpt || "",
//     content: blog?.content || "",
//     fullContent: blog?.fullContent || "",
//     tags: blog?.tags?.join(", ") || "",
//     premium: blog?.premium || false,
//     readTime: blog?.readTime || 5,
//   })

//   const [isSaving, setIsSaving] = useState(false)

//   const handleSave = async () => {
//     setIsSaving(true)
//     setTimeout(() => {
//       alert(`Blog "${formData.title}" ${blogId ? "updated" : "created"} successfully!`)
//       setIsSaving(false)
//       onBack?.()
//     }, 500)
//   }

//   return (
//     <div className="space-y-6">
//       <div className="flex items-center gap-4">
//         {onBack && (
//           <button onClick={onBack} className="p-2 hover:bg-secondary rounded-lg">
//             <ArrowLeft size={20} />
//           </button>
//         )}
//         <h1 className="text-3xl font-bold">{blogId ? "Edit Blog" : "Create New Blog"}</h1>
//       </div>

//       <div className="bg-card border border-border rounded-lg p-6 space-y-6">
//         {/* Title */}
//         <div>
//           <label className="block text-sm font-semibold mb-2">Title</label>
//           <Input
//             value={formData.title}
//             onChange={(e) => setFormData({ ...formData, title: e.target.value })}
//             placeholder="Blog title"
//           />
//         </div>

//         {/* Author */}
//         <div>
//           <label className="block text-sm font-semibold mb-2">Author</label>
//           <Input
//             value={formData.author}
//             onChange={(e) => setFormData({ ...formData, author: e.target.value })}
//             placeholder="Author name"
//           />
//         </div>

//         {/* Category and Tags */}
//         <div className="grid md:grid-cols-2 gap-4">
//           <div>
//             <label className="block text-sm font-semibold mb-2">Category</label>
//             <Input
//               value={formData.category}
//               onChange={(e) => setFormData({ ...formData, category: e.target.value })}
//               placeholder="e.g., React, TypeScript"
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-semibold mb-2">Tags (comma separated)</label>
//             <Input
//               value={formData.tags}
//               onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
//               placeholder="react, javascript, web"
//             />
//           </div>
//         </div>

//         {/* Excerpt */}
//         <div>
//           <label className="block text-sm font-semibold mb-2">Excerpt</label>
//           <Textarea
//             value={formData.excerpt}
//             onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
//             placeholder="Short description (preview text)"
//             className="h-20"
//           />
//         </div>

//         {/* Content */}
//         <div>
//           <label className="block text-sm font-semibold mb-2">Short Content</label>
//           <Textarea
//             value={formData.content}
//             onChange={(e) => setFormData({ ...formData, content: e.target.value })}
//             placeholder="Preview content"
//             className="h-24"
//           />
//         </div>

//         {/* Full Content */}
//         <div>
//           <label className="block text-sm font-semibold mb-2">Full Content</label>
//           <Textarea
//             value={formData.fullContent}
//             onChange={(e) => setFormData({ ...formData, fullContent: e.target.value })}
//             placeholder="Complete article content"
//             className="h-32"
//           />
//         </div>

//         {/* Read Time and Premium */}
//         <div className="grid md:grid-cols-2 gap-4">
//           <div>
//             <label className="block text-sm font-semibold mb-2">Read Time (minutes)</label>
//             <Input
//               type="number"
//               value={formData.readTime}
//               onChange={(e) => setFormData({ ...formData, readTime: Number.parseInt(e.target.value) || 0 })}
//               min="1"
//               max="60"
//             />
//           </div>
//           <div className="flex items-end">
//             <label className="flex items-center gap-3 cursor-pointer">
//               <input
//                 type="checkbox"
//                 checked={formData.premium}
//                 onChange={(e) => setFormData({ ...formData, premium: e.target.checked })}
//                 className="w-4 h-4"
//               />
//               <span className="text-sm font-semibold">Premium Content</span>
//             </label>
//           </div>
//         </div>

//         {/* Action Buttons */}
//         <div className="flex gap-2 pt-4">
//           <Button onClick={handleSave} disabled={isSaving} className="gap-2">
//             <Save size={16} />
//             {isSaving ? "Saving..." : "Save Blog"}
//           </Button>
//           {onBack && (
//             <Button variant="outline" onClick={onBack}>
//               Cancel
//             </Button>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }



"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Save } from "lucide-react";
import { useState } from "react";
import { createBlog } from "@/lib/api/blogs";

interface BlogEditPageProps {
  blogId?: string;
  onBack?: () => void;
}

export default function BlogEditPage({ onBack }: BlogEditPageProps) {
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [status, setStatus] = useState<"draft" | "published">("draft");
  const [file, setFile] = useState<File | null>(null);

  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    if (!title) {
      alert("Title is required");
      return;
    }

    if (!file) {
      alert("Please upload a DOCX or PDF file");
      return;
    }

    try {
      setIsSaving(true);

      const formData = new FormData();
      formData.append("title", title);
      formData.append("summary", summary);
      formData.append("status", status);
      formData.append("blogFile", file);

      const response = await createBlog(formData);

      if (response.success) {
        alert("Blog uploaded successfully 🚀");
        onBack?.();
      } else {
        alert(response.message || "Upload failed");
      }
    } catch (error: any) {
      alert("Upload failed: " + error.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        {onBack && (
          <button onClick={onBack} className="p-2 hover:bg-secondary rounded-lg">
            <ArrowLeft size={20} />
          </button>
        )}
        <h1 className="text-3xl font-bold">Upload New Blog</h1>
      </div>

      <div className="bg-card border border-border rounded-lg p-6 space-y-6">
        {/* Title */}
        <div>
          <label className="block text-sm font-semibold mb-2">Title</label>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter blog title"
          />
        </div>

        {/* Summary */}
        <div>
          <label className="block text-sm font-semibold mb-2">Summary</label>
          <Textarea
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="Short blog summary"
            className="h-24"
          />
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm font-semibold mb-2">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as any)}
            className="w-full border border-border rounded-lg p-3 bg-card"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>

        {/* File Upload */}
        <div>
          <label className="block text-sm font-semibold mb-2">
            Upload DOCX / PDF
          </label>
          <input
            type="file"
            accept=".pdf,.docx"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="w-full"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-4">
          <Button onClick={handleSave} disabled={isSaving} className="gap-2">
            <Save size={16} />
            {isSaving ? "Uploading..." : "Upload Blog"}
          </Button>

          {onBack && (
            <Button variant="outline" onClick={onBack}>
              Cancel
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
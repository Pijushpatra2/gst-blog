"use client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { mockCategories } from "@/lib/mock-data"
import { Edit, Trash2, Plus } from "lucide-react"
import { useState } from "react"

export default function CategoryManagement() {
  const [categories, setCategories] = useState(mockCategories)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  })

  const handleAddCategory = () => {
    if (!formData.name.trim()) return

    const newCategory = {
      id: `cat-${Date.now()}`,
      name: formData.name,
      description: formData.description,
      blogCount: 0,
    }

    setCategories([...categories, newCategory.name])
    setFormData({ name: "", description: "" })
    setShowForm(false)
    alert(`Category "${formData.name}" added successfully!`)
  }

  const handleDeleteCategory = (category: string) => {
    if (category === "All") {
      alert("Cannot delete the 'All' category")
      return
    }
    setCategories(categories.filter((c) => c !== category))
    alert(`Category "${category}" deleted successfully!`)
  }

  const handleEditCategory = (oldName: string) => {
    if (!formData.name.trim()) return
    setCategories(categories.map((c) => (c === oldName ? formData.name : c)))
    setEditingId(null)
    setFormData({ name: "", description: "" })
    alert(`Category updated to "${formData.name}"!`)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Category Management</h1>
        <Button onClick={() => setShowForm(true)} className="gap-2">
          <Plus size={20} />
          New Category
        </Button>
      </div>
      {/* Add/Edit Form */}
      {(showForm || editingId) && (
        <div className="bg-card border border-border rounded-lg p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">{editingId ? "Edit Category" : "Create New Category"}</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Category Name</label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., React, TypeScript, Backend"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Description</label>
              <Input
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Category description"
              />
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => {
                  if (editingId) {
                    handleEditCategory(editingId)
                  } else {
                    handleAddCategory()
                  }
                }}
              >
                {editingId ? "Update" : "Create"}
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setShowForm(false)
                  setEditingId(null)
                  setFormData({ name: "", description: "" })
                }}
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Categories Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((category) => (
          <div key={category} className="bg-card border border-border rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-2">{category}</h3>
            <p className="text-sm text-muted-foreground mb-4">
              {category === "All" ? "All Articles" : "Articles in this category"}
            </p>
            {category !== "All" && (
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setEditingId(category)
                    setFormData({ name: category, description: "" })
                    setShowForm(false)
                  }}
                  className="flex-1 p-2 text-blue-500 hover:bg-blue-100 rounded text-sm font-semibold"
                >
                  <Edit size={16} className="inline mr-2" />
                  Edit
                </button>
                <button
                  onClick={() => handleDeleteCategory(category)}
                  className="flex-1 p-2 text-red-500 hover:bg-red-100 rounded text-sm font-semibold"
                >
                  <Trash2 size={16} className="inline mr-2" />
                  Delete
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

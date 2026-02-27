"use client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { mockSubscriptionPlans } from "@/lib/mock-data"
import { Edit, Trash2, Plus, X } from "lucide-react"
import { useState } from "react"

export default function PlanManagement() {
  const [plans, setPlans] = useState(mockSubscriptionPlans)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    price: 0,
    features: [] as string[],
    popular: false,
  })
  const [newFeature, setNewFeature] = useState("")

  const handleAddFeature = () => {
    if (!newFeature.trim()) return
    setFormData({
      ...formData,
      features: [...formData.features, newFeature],
    })
    setNewFeature("")
  }

  const handleRemoveFeature = (index: number) => {
    setFormData({
      ...formData,
      features: formData.features.filter((_, i) => i !== index),
    })
  }

  const handleSavePlan = () => {
    if (!formData.name.trim() || formData.features.length === 0) {
      alert("Please fill in all fields and add at least one feature")
      return
    }

    if (editingId) {
      setPlans(
        plans.map((p) =>
          p.id === editingId
            ? {
                ...p,
                name: formData.name,
                price: formData.price,
                features: formData.features,
                popular: formData.popular,
              }
            : p,
        ),
      )
      alert(`Plan "${formData.name}" updated successfully!`)
    } else {
      const newPlan = {
        id: `plan-${Date.now()}`,
        name: formData.name,
        price: formData.price,
        features: formData.features,
        popular: formData.popular,
      }
      setPlans([...plans, newPlan])
      alert(`Plan "${formData.name}" created successfully!`)
    }

    resetForm()
  }

  const handleDeletePlan = (id: string) => {
    const plan = plans.find((p) => p.id === id)
    if (plan && ["free", "pro", "premium"].includes(id)) {
      alert("Cannot delete default plans")
      return
    }
    setPlans(plans.filter((p) => p.id !== id))
    alert("Plan deleted successfully!")
  }

  const resetForm = () => {
    setShowForm(false)
    setEditingId(null)
    setFormData({
      name: "",
      price: 0,
      features: [],
      popular: false,
    })
    setNewFeature("")
  }

  const openEditForm = (plan: (typeof mockSubscriptionPlans)[0]) => {
    setFormData({
      name: plan.name,
      price: plan.price,
      features: [...plan.features],
      popular: plan.popular || false,
    })
    setEditingId(plan.id)
    setShowForm(true)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Plan Management</h1>
        <Button onClick={() => setShowForm(true)} className="gap-2">
          <Plus size={20} />
          New Plan
        </Button>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div className="bg-card border border-border rounded-lg p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">{editingId ? "Edit Plan" : "Create New Plan"}</h2>
          <div className="space-y-4">
            {/* Plan Name and Price */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Plan Name</label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Pro, Premium"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Price (USD/month)</label>
                <Input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: Number.parseFloat(e.target.value) || 0 })}
                  placeholder="9.99"
                  step="0.01"
                  min="0"
                />
              </div>
            </div>

            {/* Features */}
            <div>
              <label className="block text-sm font-semibold mb-2">Features</label>
              <div className="flex gap-2 mb-3">
                <Input
                  value={newFeature}
                  onChange={(e) => setNewFeature(e.target.value)}
                  placeholder="Add a feature"
                  onKeyPress={(e) => e.key === "Enter" && handleAddFeature()}
                />
                <Button onClick={handleAddFeature} variant="outline">
                  Add
                </Button>
              </div>

              {/* Features List */}
              <div className="space-y-2">
                {formData.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-secondary/30 p-3 rounded">
                    <span className="text-sm">{feature}</span>
                    <button
                      onClick={() => handleRemoveFeature(idx)}
                      className="p-1 text-red-500 hover:bg-red-100 rounded"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Popular Checkbox */}
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.popular}
                onChange={(e) => setFormData({ ...formData, popular: e.target.checked })}
                className="w-4 h-4"
              />
              <span className="text-sm font-semibold">Mark as Popular</span>
            </label>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-4">
              <Button onClick={handleSavePlan}>{editingId ? "Update Plan" : "Create Plan"}</Button>
              <Button variant="outline" onClick={resetForm}>
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Plans Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div key={plan.id} className="border border-border rounded-lg p-6 relative">
            {plan.popular && (
              <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-3 py-1 rounded-bl text-xs font-bold">
                POPULAR
              </div>
            )}
            <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
            <p className="text-3xl font-bold mb-4">${plan.price}/mo</p>
            <ul className="space-y-2 mb-6">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="text-sm">
                  ✓ {feature}
                </li>
              ))}
            </ul>
            <div className="flex gap-2">
              <button
                onClick={() => openEditForm(plan)}
                className="flex-1 p-2 text-blue-500 hover:bg-blue-100 rounded flex items-center justify-center gap-2"
              >
                <Edit size={16} />
                Edit
              </button>
              <button
                onClick={() => handleDeletePlan(plan.id)}
                className="flex-1 p-2 text-red-500 hover:bg-red-100 rounded flex items-center justify-center gap-2"
              >
                <Trash2 size={16} />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

"use client"
import { Button } from "@/components/ui/button"
import { mockSubscriptionPlans } from "@/lib/mock-data"
import { Edit, Trash2 } from "lucide-react"

export default function SubscriptionPlans() {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Subscription Plans</h1>
        <Button>Add New Plan</Button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {mockSubscriptionPlans.map((plan) => (
          <div key={plan.id} className="border border-border rounded-lg p-6">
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
              <Button variant="outline" className="flex-1 gap-2 bg-transparent">
                <Edit size={16} />
              </Button>
              <Button variant="outline" className="flex-1 gap-2 bg-transparent">
                <Trash2 size={16} />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

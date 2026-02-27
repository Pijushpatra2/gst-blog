"use client"
import { useApp } from "../../app-provider"
import { CreditCard } from "lucide-react"

export default function PaymentHistory() {
  const { state } = useApp()

  const mockPayments = [
    { id: "1", date: "2024-01-15", description: "Monthly Subscription", amount: "$9.99", status: "Completed" },
    { id: "2", date: "2024-01-10", description: "Paid Call - 60 min", amount: "$80.00", status: "Completed" },
    { id: "3", date: "2024-01-08", description: "Monthly Subscription", amount: "$9.99", status: "Completed" },
  ]

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Payment History</h1>

      {mockPayments.length > 0 ? (
        <div className="border border-border rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-secondary border-b border-border">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold">Date</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Description</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Amount</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {mockPayments.map((payment) => (
                <tr key={payment.id} className="border-b border-border hover:bg-secondary/30">
                  <td className="px-6 py-3 text-sm">{payment.date}</td>
                  <td className="px-6 py-3 text-sm">{payment.description}</td>
                  <td className="px-6 py-3 text-sm font-semibold">{payment.amount}</td>
                  <td className="px-6 py-3 text-sm">
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                      {payment.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 border border-dashed border-border rounded-lg">
          <CreditCard size={48} className="text-muted-foreground mb-4" />
          <p className="text-muted-foreground">No payment history yet</p>
        </div>
      )}
    </div>
  )
}

"use client"
import { useApp } from "../../app-provider"
import { Phone, CheckCircle, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

// Dummy calls data
const dummyCalls = [
  {
    id: "call-1",
    userId: "user-1",
    userName: "John Doe",
    duration: 30 as const,
    scheduledDate: "2024-01-25",
    scheduledTime: "10:00 AM",
    status: "booked" as const,
    amount: 45,
  },
  {
    id: "call-2",
    userId: "user-2",
    userName: "Jane Smith",
    duration: 60 as const,
    scheduledDate: "2024-01-26",
    scheduledTime: "2:00 PM",
    status: "booked" as const,
    amount: 80,
  },
  {
    id: "call-3",
    userId: "user-3",
    userName: "Mike Johnson",
    duration: 15 as const,
    scheduledDate: "2024-01-20",
    scheduledTime: "11:00 AM",
    status: "completed" as const,
    amount: 25,
  },
  {
    id: "call-4",
    userId: "user-4",
    userName: "Sarah Wilson",
    duration: 30 as const,
    scheduledDate: "2024-01-19",
    scheduledTime: "3:00 PM",
    status: "completed" as const,
    amount: 45,
  },
  {
    id: "call-5",
    userId: "user-5",
    userName: "Alex Kumar",
    duration: 60 as const,
    scheduledDate: "2024-01-27",
    scheduledTime: "9:00 AM",
    status: "booked" as const,
    amount: 80,
  },
]

export default function CallManagement() {
  const { state } = useApp()

  // Use dummy calls if no real calls exist
  const calls = state.userPaidCalls.length > 0 ? state.userPaidCalls : dummyCalls

  const handleCompleteCall = (id: string) => {
    alert(`Call ${id} marked as completed`)
  }

  const handleCancelCall = (id: string) => {
    alert(`Call ${id} has been cancelled`)
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Call Management</h1>

      <div className="bg-card border border-border rounded-lg p-6 mb-6">
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <p className="text-muted-foreground text-sm">Booked Calls</p>
            <p className="text-3xl font-bold">{calls.filter((c) => c.status === "booked").length}</p>
          </div>
          <div>
            <p className="text-muted-foreground text-sm">Completed</p>
            <p className="text-3xl font-bold">{calls.filter((c) => c.status === "completed").length}</p>
          </div>
          <div>
            <p className="text-muted-foreground text-sm">Revenue</p>
            <p className="text-3xl font-bold">
              $
              {calls
                .filter((c) => c.status === "completed")
                .reduce((sum, c) => sum + c.amount, 0)
                .toFixed(2)}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {calls.length > 0 ? (
          calls.map((call) => (
            <div key={call.id} className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold">{call.userName}</h3>
                  <div className="flex gap-4 mt-2 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Phone size={16} />
                      {call.duration} min - ${call.amount}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={16} />
                      {call.scheduledDate} at {call.scheduledTime}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  {call.status === "booked" && (
                    <>
                      <Button size="sm" onClick={() => handleCompleteCall(call.id)} className="gap-2">
                        <CheckCircle size={16} />
                        Complete
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleCancelCall(call.id)}>
                        Cancel
                      </Button>
                    </>
                  )}
                  {call.status === "completed" && (
                    <span className="text-green-600 font-semibold text-sm flex items-center gap-1">
                      <CheckCircle size={16} />
                      Completed
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-12 border border-dashed border-border rounded-lg">
            <Phone size={48} className="text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No calls booked yet</p>
          </div>
        )}
      </div>
    </div>
  )
}

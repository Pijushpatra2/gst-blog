"use client"
import { useApp } from "../../app-provider"
import { Calendar, Clock, DollarSign, CheckCircle } from "lucide-react"

export default function CallHistory() {
  const { state } = useApp()

  const completedCalls = state.userPaidCalls.filter((c) => c.status === "completed")
  const upcomingCalls = state.userPaidCalls.filter((c) => c.status === "booked")

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Call History</h1>

      {/* Upcoming Calls */}
      {upcomingCalls.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Upcoming Calls</h2>
          <div className="space-y-3">
            {upcomingCalls.map((call) => (
              <div key={call.id} className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <h3 className="font-bold">{call.duration} Minute Call</h3>
                </div>
                <div className="grid md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-muted-foreground" />
                    <span>{call.scheduledDate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-muted-foreground" />
                    <span>{call.scheduledTime}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign size={16} className="text-muted-foreground" />
                    <span>${call.amount.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Completed Calls */}
      {completedCalls.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-4">Completed Calls</h2>
          <div className="space-y-3">
            {completedCalls.map((call) => (
              <div key={call.id} className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <CheckCircle size={20} className="text-green-600" />
                    <div>
                      <h3 className="font-bold">{call.duration} Minute Call</h3>
                      <p className="text-sm text-muted-foreground">
                        {call.scheduledDate} at {call.scheduledTime}
                      </p>
                    </div>
                  </div>
                  <span className="font-bold">${call.amount.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {state.userPaidCalls.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 border border-dashed border-border rounded-lg">
          <Clock size={48} className="text-muted-foreground mb-4" />
          <p className="text-muted-foreground mb-4">No calls booked yet</p>
        </div>
      )}
    </div>
  )
}

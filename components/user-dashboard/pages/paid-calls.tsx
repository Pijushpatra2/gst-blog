"use client"
import { useApp } from "../../app-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Calendar, Clock, BookOpen } from "lucide-react"
import { useState } from "react"

export default function PaidCalls() {
  const { state, dispatch } = useApp()
  const [duration, setDuration] = useState<15 | 30 | 60>(30)
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")

  const handleBookCall = () => {
    if (!date || !time) {
      alert("Please select a date and time")
      return
    }

    const newCall = {
      id: `call-${Date.now()}`,
      userId: state.currentUser?.id || "",
      userName: state.currentUser?.name || "",
      duration,
      scheduledDate: date,
      scheduledTime: time,
      status: "booked" as const,
      amount: duration === 15 ? 25 : duration === 30 ? 45 : 80,
    }

    dispatch({ type: "ADD_PAID_CALL", payload: newCall })
    setDate("")
    setTime("")
    alert("Call booked successfully!")
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Book a Paid Call</h1>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Booking Form */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-xl font-bold mb-6">Schedule Your Call</h2>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-3">Duration</label>
              <div className="flex gap-2">
                {[15, 30, 60].map((d) => (
                  <button
                    key={d}
                    onClick={() => setDuration(d as 15 | 30 | 60)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                      duration === d ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-secondary/80"
                    }`}
                  >
                    {d} min
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Date</label>
              <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Time</label>
              <Input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
            </div>

            <Button onClick={handleBookCall} className="w-full">
              Book Call - ${duration === 15 ? "25" : duration === 30 ? "45" : "80"}
            </Button>
          </div>
        </div>

        {/* Info */}
        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-bold flex items-center gap-2 mb-2">
              <Calendar size={20} /> Flexible Scheduling
            </h3>
            <p className="text-sm text-muted-foreground">
              Choose your preferred date and time for the call. Sessions are conducted over video conference.
            </p>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h3 className="font-bold flex items-center gap-2 mb-2">
              <BookOpen size={20} /> Expert Guidance
            </h3>
            <p className="text-sm text-muted-foreground">
              Get one-on-one mentoring and guidance from experienced developers on topics of your choice.
            </p>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <h3 className="font-bold flex items-center gap-2 mb-2">
              <Clock size={20} /> Personalized Support
            </h3>
            <p className="text-sm text-muted-foreground">
              Discuss your specific challenges and get tailored solutions and advice.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

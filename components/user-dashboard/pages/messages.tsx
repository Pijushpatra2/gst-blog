"use client"
import { useApp } from "../../app-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { Send } from "lucide-react"

export default function Messages() {
  const { state, dispatch } = useApp()
  const [messageText, setMessageText] = useState("")

  const handleSendMessage = () => {
    if (!messageText.trim()) return

    const newMessage = {
      id: `msg-${Date.now()}`,
      fromId: state.currentUser?.id || "",
      toId: "admin-1",
      content: messageText,
      timestamp: new Date().toISOString(),
      read: false,
    }

    dispatch({ type: "ADD_MESSAGE", payload: newMessage })
    setMessageText("")
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Messages with Admin</h1>

      <div className="bg-card border border-border rounded-lg flex flex-col h-96">
        {/* Message List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {state.userMessages.length > 0 ? (
            state.userMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.fromId === state.currentUser?.id ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    msg.fromId === state.currentUser?.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-foreground"
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>
                  <p className="text-xs mt-1 opacity-70">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground">
              <p>No messages yet. Start a conversation!</p>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="border-t border-border p-4 flex gap-2">
          <Input
            placeholder="Type a message..."
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
            className="bg-background"
          />
          <Button onClick={handleSendMessage} size="sm" className="gap-2">
            <Send size={16} />
          </Button>
        </div>
      </div>
    </div>
  )
}

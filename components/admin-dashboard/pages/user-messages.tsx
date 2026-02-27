"use client"
import { useApp } from "../../app-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MessageSquare } from "lucide-react"
import { useState } from "react"

// Dummy messages data
const dummyMessages = [
  {
    id: "msg-1",
    fromId: "user-1",
    toId: "admin-1",
    content: "How can I upgrade my subscription?",
    timestamp: "2024-01-20T10:30:00Z",
    read: true,
  },
  {
    id: "msg-2",
    fromId: "admin-1",
    toId: "user-1",
    content: "You can upgrade by going to your account settings and selecting a higher tier plan.",
    timestamp: "2024-01-20T10:45:00Z",
    read: true,
  },
  {
    id: "msg-3",
    fromId: "user-2",
    toId: "admin-1",
    content: "Is there a refund policy?",
    timestamp: "2024-01-21T14:20:00Z",
    read: true,
  },
  {
    id: "msg-4",
    fromId: "admin-1",
    toId: "user-2",
    content: "Yes, we offer a 7-day money-back guarantee on all subscriptions.",
    timestamp: "2024-01-21T14:35:00Z",
    read: true,
  },
  {
    id: "msg-5",
    fromId: "user-3",
    toId: "admin-1",
    content: "Can I schedule a call with an expert?",
    timestamp: "2024-01-22T09:15:00Z",
    read: false,
  },
  {
    id: "msg-6",
    fromId: "user-4",
    toId: "admin-1",
    content: "The premium content doesn't load properly on mobile",
    timestamp: "2024-01-22T16:50:00Z",
    read: false,
  },
]

export default function UserMessages() {
  const { state, dispatch } = useApp()
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null)
  const [replyText, setReplyText] = useState("")

  // Use dummy messages if no real messages exist
  const allMessages = state.userMessages.length > 0 ? state.userMessages : dummyMessages

  const userChats = allMessages.reduce(
    (acc, msg) => {
      const userId = msg.fromId === "admin-1" ? msg.toId : msg.fromId
      if (!acc[userId]) acc[userId] = []
      acc[userId].push(msg)
      return acc
    },
    {} as Record<string, typeof allMessages>,
  )

  const selectedChat = selectedUserId ? userChats[selectedUserId] : null

  const handleSendReply = () => {
    if (!replyText.trim() || !selectedUserId) return

    const reply = {
      id: `msg-${Date.now()}`,
      fromId: "admin-1",
      toId: selectedUserId,
      content: replyText,
      timestamp: new Date().toISOString(),
      read: true,
    }

    dispatch({ type: "ADD_MESSAGE", payload: reply })
    setReplyText("")
  }

  const getUserName = (userId: string) => {
    if (userId === "user-1") return "John Doe"
    if (userId === "user-2") return "Jane Smith"
    if (userId === "user-3") return "Mike Johnson"
    if (userId === "user-4") return "Sarah Wilson"
    return `User ${userId}`
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">User Messages</h1>

      <div className="grid md:grid-cols-4 gap-6 h-96">
        {/* User List */}
        <div className="md:col-span-1 border border-border rounded-lg p-4 bg-card flex flex-col">
          <h2 className="text-lg font-bold mb-4">Conversations</h2>
          <div className="flex-1 overflow-y-auto space-y-2">
            {Object.keys(userChats).length > 0 ? (
              Object.keys(userChats).map((userId) => {
                const unreadCount = userChats[userId].filter((msg) => !msg.read && msg.toId === "admin-1").length
                return (
                  <button
                    key={userId}
                    onClick={() => setSelectedUserId(userId)}
                    className={`w-full text-left p-3 rounded-lg transition-colors text-sm ${
                      selectedUserId === userId ? "bg-primary text-primary-foreground" : "hover:bg-secondary"
                    }`}
                  >
                    <p className="font-semibold">{getUserName(userId)}</p>
                    <p className="text-xs opacity-70">
                      {userChats[userId].length} messages
                      {unreadCount > 0 && ` (${unreadCount} unread)`}
                    </p>
                  </button>
                )
              })
            ) : (
              <p className="text-xs text-muted-foreground">No messages</p>
            )}
          </div>
        </div>

        {/* Chat View */}
        <div className="md:col-span-3 border border-border rounded-lg bg-card flex flex-col">
          {selectedChat ? (
            <>
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {selectedChat.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.fromId === "admin-1" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-xs px-4 py-2 rounded-lg text-sm ${
                        msg.fromId === "admin-1" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-border p-3 flex gap-2">
                <Input
                  placeholder="Type reply..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendReply()}
                  className="bg-background"
                />
                <Button onClick={handleSendReply} size="sm">
                  Reply
                </Button>
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground">
              <MessageSquare size={48} className="text-muted-foreground" />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

"use client"
import { useApp } from "../../app-provider"
import { AlertCircle } from "lucide-react"

// Dummy confusion marks data
const dummyConfusionMarks = [
  {
    id: "cm-1",
    blogId: "1",
    blogTitle: "Getting Started with React Hooks",
    userId: "user-1",
    userName: "John Doe",
    message: "The difference between useEffect and useLayoutEffect is unclear",
    createdAt: "2024-01-15T10:30:00Z",
  },
  {
    id: "cm-2",
    blogId: "1",
    blogTitle: "Getting Started with React Hooks",
    userId: "user-2",
    userName: "Jane Smith",
    message: "Custom hooks explanation needs more examples",
    createdAt: "2024-01-16T14:20:00Z",
  },
  {
    id: "cm-3",
    blogId: "2",
    blogTitle: "Advanced TypeScript Patterns",
    userId: "user-3",
    userName: "Mike Johnson",
    message: "Conditional types syntax is confusing",
    createdAt: "2024-01-18T09:15:00Z",
  },
  {
    id: "cm-4",
    blogId: "2",
    blogTitle: "Advanced TypeScript Patterns",
    userId: "user-4",
    userName: "Sarah Wilson",
    message: "Need more explanation on discriminated unions",
    createdAt: "2024-01-19T11:45:00Z",
  },
  {
    id: "cm-5",
    blogId: "3",
    blogTitle: "Building Scalable Node.js Applications",
    userId: "user-5",
    userName: "Alex Kumar",
    message: "Microservices architecture section is too brief",
    createdAt: "2024-01-20T16:30:00Z",
  },
  {
    id: "cm-6",
    blogId: "4",
    blogTitle: "Web Performance Optimization Tips",
    userId: "user-1",
    userName: "John Doe",
    message: "Core Web Vitals optimization needs clarification",
    createdAt: "2024-01-21T13:00:00Z",
  },
]

export default function ConfusionAnalytics() {
  const { state } = useApp()

  // Use dummy data if no real confusion marks exist
  const confusionMarks = state.confusionMarks.length > 0 ? state.confusionMarks : dummyConfusionMarks

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Confusion Marks Analytics</h1>

      <div className="bg-card border border-border rounded-lg p-6 mb-6">
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <p className="text-muted-foreground text-sm">Total Marks</p>
            <p className="text-3xl font-bold">{confusionMarks.length}</p>
          </div>
          <div>
            <p className="text-muted-foreground text-sm">Unique Articles</p>
            <p className="text-3xl font-bold">{new Set(confusionMarks.map((m) => m.blogId)).size}</p>
          </div>
          <div>
            <p className="text-muted-foreground text-sm">Unique Users</p>
            <p className="text-3xl font-bold">{new Set(confusionMarks.map((m) => m.userId)).size}</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {confusionMarks.length > 0 ? (
          confusionMarks.map((mark) => (
            <div key={mark.id} className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertCircle size={20} className="text-orange-600 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 className="font-bold text-foreground">{mark.blogTitle}</h3>
                  <p className="text-sm text-muted-foreground mt-1">"{mark.message}"</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Marked by {mark.userName} on {new Date(mark.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-12 border border-dashed border-border rounded-lg">
            <AlertCircle size={48} className="text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No confusion marks yet</p>
          </div>
        )}
      </div>
    </div>
  )
}

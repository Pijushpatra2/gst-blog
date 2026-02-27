"use client"
import { useApp } from "../../app-provider"
import { AlertCircle } from "lucide-react"

export default function ConfusionMarks() {
  const { state } = useApp()

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Marked as Confusing</h1>

      {state.confusionMarks.length > 0 ? (
        <div className="space-y-4">
          {state.confusionMarks.map((mark) => (
            <div key={mark.id} className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertCircle size={20} className="text-orange-600 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 className="font-bold text-foreground">{mark.blogTitle}</h3>
                  <p className="text-sm text-muted-foreground mt-1">"{mark.message}"</p>
                  <p className="text-xs text-muted-foreground mt-2">Marked by {mark.userName}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 border border-dashed border-border rounded-lg">
          <AlertCircle size={48} className="text-muted-foreground mb-4" />
          <p className="text-muted-foreground">No sections marked as confusing yet</p>
        </div>
      )}
    </div>
  )
}

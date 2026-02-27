"use client"
import { Button } from "@/components/ui/button"
import { AlertCircle, Highlighter } from "lucide-react"

interface HighlightTooltipProps {
  selectedText: string
  onHighlight: () => void
  onConfusing: () => void
  position?: { x: number; y: number }
}

export function HighlightTooltip({ selectedText, onHighlight, onConfusing, position }: HighlightTooltipProps) {
  if (!selectedText) return null

  const style = position ? { top: `${position.y}px`, left: `${position.x}px` } : {}

  return (
    <div className="fixed bg-card border border-border rounded-lg p-3 shadow-lg z-50 max-w-xs" style={style}>
      <p className="text-xs text-muted-foreground mb-3 line-clamp-2">"{selectedText}"</p>
      <div className="flex gap-2">
        <Button size="sm" variant="default" className="flex-1 text-xs gap-1" onClick={onHighlight}>
          <Highlighter size={14} />
          Highlight
        </Button>
        <Button size="sm" variant="outline" className="flex-1 text-xs gap-1 bg-transparent" onClick={onConfusing}>
          <AlertCircle size={14} />
          Confusing
        </Button>
      </div>
    </div>
  )
}

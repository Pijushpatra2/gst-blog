// Utility functions for protecting content in the blog reader

export function disableTextSelection(elementId: string) {
  const element = document.getElementById(elementId)
  if (!element) return

  element.style.userSelect = "none"
  element.style.WebkitUserSelect = "none"
  ;(element.style as any).MozUserSelect = "none"
  ;(element.style as any).msUserSelect = "none"
}

export function disableContextMenu(elementId: string) {
  const element = document.getElementById(elementId)
  if (!element) return

  element.addEventListener("contextmenu", (e) => {
    e.preventDefault()
  })
}

export function disableKeyboardShortcuts(elementId: string) {
  const element = document.getElementById(elementId)
  if (!element) return

  element.addEventListener("keydown", (e) => {
    // Disable Ctrl+C, Cmd+C
    if ((e.ctrlKey || e.metaKey) && e.key === "c") {
      e.preventDefault()
    }
    // Disable Ctrl+X, Cmd+X
    if ((e.ctrlKey || e.metaKey) && e.key === "x") {
      e.preventDefault()
    }
    // Disable Ctrl+A, Cmd+A
    if ((e.ctrlKey || e.metaKey) && e.key === "a") {
      e.preventDefault()
    }
  })
}

export function addWatermark(userName: string) {
  const watermark = document.createElement("div")
  watermark.style.position = "fixed"
  watermark.style.top = "50%"
  watermark.style.left = "50%"
  watermark.style.transform = "translate(-50%, -50%) rotate(-45deg)"
  watermark.style.fontSize = "72px"
  watermark.style.fontWeight = "bold"
  watermark.style.opacity = "0.1"
  watermark.style.pointerEvents = "none"
  watermark.style.zIndex = "0"
  watermark.style.color = "var(--color-primary)"
  watermark.style.whiteSpace = "nowrap"
  watermark.textContent = userName
  document.body.appendChild(watermark)

  return () => watermark.remove()
}

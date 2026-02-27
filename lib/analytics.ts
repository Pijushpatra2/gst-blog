// Analytics tracking for user interactions

export interface AnalyticsEvent {
  type: "view" | "highlight" | "bookmark" | "confusion_mark" | "message" | "call_booked"
  blogId?: string
  userId?: string
  timestamp: string
}

export const analytics: AnalyticsEvent[] = []

export function trackEvent(event: Omit<AnalyticsEvent, "timestamp">) {
  analytics.push({
    ...event,
    timestamp: new Date().toISOString(),
  })
}

export function getAnalytics() {
  return analytics
}

export function getEventsByType(type: string) {
  return analytics.filter((e) => e.type === type)
}

export function getMostViewedBlogs() {
  const viewCounts: Record<string, number> = {}
  analytics
    .filter((e) => e.type === "view" && e.blogId)
    .forEach((e) => {
      viewCounts[e.blogId || ""] = (viewCounts[e.blogId || ""] || 0) + 1
    })
  return viewCounts
}

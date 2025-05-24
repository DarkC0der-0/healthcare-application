type EventData = {
  eventName: string
  userId?: string
  properties?: Record<string, any>
}

export async function trackEvent({ eventName, userId, properties }: EventData) {
  // This is a placeholder for your analytics implementation
  // You would typically send this data to your analytics provider

  if (process.env.NODE_ENV === "development") {
    console.log("Analytics Event:", { eventName, userId, properties })
    return
  }

  try {
    // Example implementation for Google Analytics
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", eventName, {
        user_id: userId,
        ...properties,
      })
    }

    // You could also send to your own analytics endpoint
    await fetch("/api/analytics/track", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        eventName,
        userId,
        properties,
        timestamp: new Date().toISOString(),
      }),
    })
  } catch (error) {
    console.error("Error tracking event:", error)
  }
}

export function pageView(url: string) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("config", process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID!, {
      page_path: url,
    })
  }
}

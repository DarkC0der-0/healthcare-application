import { MainLayout } from "@/components/main-layout"
import { AnimatedPageTransition } from "@/components/animated-page-transition"
import { NotificationSystem } from "@/components/notification-system"

export default function NotificationsPage() {
  return (
    <MainLayout>
      <AnimatedPageTransition>
        <div className="space-y-6">
          <h1 className="text-3xl font-bold">Notifications</h1>
          <p className="text-gray-600">
            Stay updated with your appointments, medications, and important healthcare information.
          </p>
          <NotificationSystem userId="current-user" />
        </div>
      </AnimatedPageTransition>
    </MainLayout>
  )
}

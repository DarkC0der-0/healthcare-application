import { MainLayout } from "@/components/main-layout"
import { EnhancedAuditLogViewer } from "@/components/enhanced-audit-log-viewer"
import { SecureMessaging } from "@/components/secure-messaging"
import { SecureDocumentViewer } from "@/components/secure-document-viewer"
import { AnimatedPageTransition } from "@/components/animated-page-transition"

export default function SecurityPage() {
  return (
    <MainLayout>
      <AnimatedPageTransition>
        <div className="space-y-8">
          <h1 className="text-3xl font-bold">Security & Privacy</h1>
          <p className="text-gray-600">
            Your health data is protected with end-to-end encryption and complies with HIPAA regulations.
          </p>

          <div className="grid grid-cols-1 gap-8">
            <SecureMessaging />
            <SecureDocumentViewer />
            <EnhancedAuditLogViewer />
          </div>
        </div>
      </AnimatedPageTransition>
    </MainLayout>
  )
}

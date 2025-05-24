"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Smartphone, Mail, Shield, Key, AlertTriangle, CheckCircle2, Fingerprint, QrCode } from "lucide-react"
import { generateSecureToken } from "@/lib/encryption"
import { logAuditEvent, AuditEventType } from "@/lib/audit-logger"

export function MultiFactorAuth() {
  const [activeTab, setActiveTab] = useState("methods")
  const [mfaEnabled, setMfaEnabled] = useState(true)
  const [smsEnabled, setSmsEnabled] = useState(true)
  const [emailEnabled, setEmailEnabled] = useState(false)
  const [appEnabled, setAppEnabled] = useState(false)
  const [verificationCode, setVerificationCode] = useState("")
  const [isVerifying, setIsVerifying] = useState(false)
  const [verificationSuccess, setVerificationSuccess] = useState(false)
  const [verificationError, setVerificationError] = useState(false)

  const handleMfaToggle = (enabled) => {
    if (!enabled) {
      // Show confirmation dialog in a real app
      setMfaEnabled(false)

      // Log audit event
      logAuditEvent({
        userId: "current-user",
        userRole: "Patient",
        eventType: AuditEventType.SECURITY_CHANGE,
        resourceType: "Security",
        resourceId: "mfa",
        action: "Disable MFA",
        ipAddress: "127.0.0.1",
        userAgent: navigator.userAgent,
        status: "SUCCESS",
      })
    } else {
      setMfaEnabled(true)
      setActiveTab("setup")

      // Log audit event
      logAuditEvent({
        userId: "current-user",
        userRole: "Patient",
        eventType: AuditEventType.SECURITY_CHANGE,
        resourceType: "Security",
        resourceId: "mfa",
        action: "Enable MFA",
        ipAddress: "127.0.0.1",
        userAgent: navigator.userAgent,
        status: "SUCCESS",
      })
    }
  }

  const handleMethodToggle = (method, enabled) => {
    if (method === "sms") {
      setSmsEnabled(enabled)
    } else if (method === "email") {
      setEmailEnabled(enabled)
    } else if (method === "app") {
      setAppEnabled(enabled)
    }

    // Log audit event
    logAuditEvent({
      userId: "current-user",
      userRole: "Patient",
      eventType: AuditEventType.SECURITY_CHANGE,
      resourceType: "Security",
      resourceId: `mfa-${method}`,
      action: `${enabled ? "Enable" : "Disable"} MFA Method`,
      ipAddress: "127.0.0.1",
      userAgent: navigator.userAgent,
      status: "SUCCESS",
      details: `MFA method: ${method}`,
    })
  }

  const handleVerifyCode = () => {
    if (!verificationCode) return

    setIsVerifying(true)

    // Simulate verification
    setTimeout(() => {
      setIsVerifying(false)

      // For demo purposes, any 6-digit code is valid
      if (verificationCode.length === 6 && /^\d+$/.test(verificationCode)) {
        setVerificationSuccess(true)
        setVerificationError(false)

        // Log audit event
        logAuditEvent({
          userId: "current-user",
          userRole: "Patient",
          eventType: AuditEventType.SECURITY_CHANGE,
          resourceType: "Security",
          resourceId: "mfa-verification",
          action: "Verify MFA Code",
          ipAddress: "127.0.0.1",
          userAgent: navigator.userAgent,
          status: "SUCCESS",
        })

        // Reset after a delay
        setTimeout(() => {
          setVerificationSuccess(false)
          setVerificationCode("")
          setActiveTab("methods")
        }, 2000)
      } else {
        setVerificationError(true)
        setVerificationSuccess(false)

        // Log audit event
        logAuditEvent({
          userId: "current-user",
          userRole: "Patient",
          eventType: AuditEventType.SECURITY_CHANGE,
          resourceType: "Security",
          resourceId: "mfa-verification",
          action: "Verify MFA Code",
          ipAddress: "127.0.0.1",
          userAgent: navigator.userAgent,
          status: "FAILURE",
          reason: "Invalid verification code",
        })
      }
    }, 1500)
  }

  const handleSendCode = (method) => {
    // Simulate sending code
    console.log(`Sending code via ${method}`)

    // Log audit event
    logAuditEvent({
      userId: "current-user",
      userRole: "Patient",
      eventType: AuditEventType.SECURITY_CHANGE,
      resourceType: "Security",
      resourceId: `mfa-${method}`,
      action: "Send MFA Code",
      ipAddress: "127.0.0.1",
      userAgent: navigator.userAgent,
      status: "SUCCESS",
      details: `Sent via ${method}`,
    })
  }

  // Generate a fake TOTP secret
  const totpSecret = generateSecureToken(16)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Multi-Factor Authentication</CardTitle>
            <CardDescription>Secure your account with additional verification methods</CardDescription>
          </div>
          <div className="flex items-center space-x-2">
            <Switch id="mfa-toggle" checked={mfaEnabled} onCheckedChange={handleMfaToggle} />
            <Label htmlFor="mfa-toggle">{mfaEnabled ? "Enabled" : "Disabled"}</Label>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {mfaEnabled ? (
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-2 mb-6">
              <TabsTrigger value="methods">MFA Methods</TabsTrigger>
              <TabsTrigger value="setup">Setup & Verify</TabsTrigger>
            </TabsList>

            <TabsContent value="methods">
              <div className="space-y-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-cyan-100 p-2 rounded-full">
                        <Smartphone className="h-5 w-5 text-cyan-600" />
                      </div>
                      <div>
                        <h3 className="font-medium">SMS Verification</h3>
                        <p className="text-sm text-gray-500">Receive a code via text message</p>
                      </div>
                    </div>
                    <Switch checked={smsEnabled} onCheckedChange={(checked) => handleMethodToggle("sms", checked)} />
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-cyan-100 p-2 rounded-full">
                        <Mail className="h-5 w-5 text-cyan-600" />
                      </div>
                      <div>
                        <h3 className="font-medium">Email Verification</h3>
                        <p className="text-sm text-gray-500">Receive a code via email</p>
                      </div>
                    </div>
                    <Switch
                      checked={emailEnabled}
                      onCheckedChange={(checked) => handleMethodToggle("email", checked)}
                    />
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-cyan-100 p-2 rounded-full">
                        <Shield className="h-5 w-5 text-cyan-600" />
                      </div>
                      <div>
                        <h3 className="font-medium">Authenticator App</h3>
                        <p className="text-sm text-gray-500">Use an authenticator app like Google Authenticator</p>
                      </div>
                    </div>
                    <Switch checked={appEnabled} onCheckedChange={(checked) => handleMethodToggle("app", checked)} />
                  </div>
                </div>

                <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                  <div className="flex gap-3">
                    <div className="flex-shrink-0">
                      <AlertTriangle className="h-5 w-5 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-amber-800">Important Security Notice</h3>
                      <p className="text-sm text-amber-700 mt-1">
                        For enhanced security and HIPAA compliance, we strongly recommend enabling at least two MFA
                        methods.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="setup">
              <div className="space-y-6">
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="font-medium mb-4">Verify Your Identity</h3>

                  {smsEnabled && (
                    <div className="mb-6">
                      <div className="flex items-center gap-2 mb-2">
                        <Smartphone className="h-4 w-4 text-gray-500" />
                        <Label>SMS Verification</Label>
                      </div>
                      <div className="flex gap-2">
                        <Input value="+1 (555) 123-4567" disabled className="bg-gray-100" />
                        <Button variant="outline" onClick={() => handleSendCode("sms")}>
                          Send Code
                        </Button>
                      </div>
                    </div>
                  )}

                  {emailEnabled && (
                    <div className="mb-6">
                      <div className="flex items-center gap-2 mb-2">
                        <Mail className="h-4 w-4 text-gray-500" />
                        <Label>Email Verification</Label>
                      </div>
                      <div className="flex gap-2">
                        <Input value="j***@example.com" disabled className="bg-gray-100" />
                        <Button variant="outline" onClick={() => handleSendCode("email")}>
                          Send Code
                        </Button>
                      </div>
                    </div>
                  )}

                  {appEnabled && (
                    <div className="mb-6">
                      <div className="flex items-center gap-2 mb-2">
                        <Shield className="h-4 w-4 text-gray-500" />
                        <Label>Authenticator App</Label>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-4 items-center">
                        <div className="bg-white p-4 rounded-lg border">
                          <QrCode className="h-32 w-32" />
                        </div>
                        <div className="space-y-2">
                          <p className="text-sm text-gray-600">
                            Scan this QR code with your authenticator app or enter the key manually:
                          </p>
                          <div className="font-mono bg-gray-100 p-2 rounded text-sm">{totpSecret}</div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="verification-code">Enter Verification Code</Label>
                    <div className="flex gap-2">
                      <Input
                        id="verification-code"
                        placeholder="6-digit code"
                        value={verificationCode}
                        onChange={(e) => {
                          setVerificationCode(e.target.value)
                          setVerificationError(false)
                        }}
                        maxLength={6}
                        className={verificationError ? "border-red-500" : ""}
                      />
                      <Button onClick={handleVerifyCode} disabled={!verificationCode || isVerifying}>
                        {isVerifying ? (
                          <div className="flex items-center gap-2">
                            <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                            <span>Verifying</span>
                          </div>
                        ) : verificationSuccess ? (
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4" />
                            <span>Verified</span>
                          </div>
                        ) : (
                          "Verify"
                        )}
                      </Button>
                    </div>
                    {verificationError && (
                      <p className="text-sm text-red-500">Invalid verification code. Please try again.</p>
                    )}
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-medium mb-2">Recovery Options</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    If you lose access to your MFA methods, you can use these recovery options:
                  </p>

                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-cyan-100 p-2 rounded-full">
                        <Key className="h-4 w-4 text-cyan-600" />
                      </div>
                      <div>
                        <h4 className="text-sm font-medium">Recovery Codes</h4>
                        <p className="text-xs text-gray-500">Generate one-time use recovery codes</p>
                      </div>
                      <Button variant="outline" size="sm" className="ml-auto">
                        Generate
                      </Button>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="bg-cyan-100 p-2 rounded-full">
                        <Fingerprint className="h-4 w-4 text-cyan-600" />
                      </div>
                      <div>
                        <h4 className="text-sm font-medium">Trusted Devices</h4>
                        <p className="text-xs text-gray-500">Manage devices that don't require MFA</p>
                      </div>
                      <Button variant="outline" size="sm" className="ml-auto">
                        Manage
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        ) : (
          <div className="bg-gray-50 p-6 rounded-lg text-center">
            <Shield className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">Multi-Factor Authentication is Disabled</h3>
            <p className="text-gray-600 mb-6">
              Enable MFA to add an extra layer of security to your account and protect your sensitive health
              information.
            </p>
            <Button onClick={() => handleMfaToggle(true)}>Enable MFA</Button>
          </div>
        )}
      </CardContent>
      <CardFooter className="border-t pt-6">
        <div className="w-full flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <div className="text-sm text-gray-500">
            <p>Last security update: May 15, 2023</p>
          </div>
          <Button variant="outline">Security Settings</Button>
        </div>
      </CardFooter>
    </Card>
  )
}

"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Camera, Edit, Key, Lock, LogOut, Save, Shield } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { toast } from "@/hooks/use-toast"
import { placeholderImages } from "@/utils/placeholder-images"

export function ProfileContent() {
  const [isEditing, setIsEditing] = useState(false)
  const [showChangePasswordDialog, setShowChangePasswordDialog] = useState(false)
  const [showSecurityLogDialog, setShowSecurityLogDialog] = useState(false)

  // User profile state
  const [profile, setProfile] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "(555) 123-4567",
    dateOfBirth: "1985-06-15",
    gender: "male",
    address: "123 Main St, Apt 4B",
    city: "New York",
    state: "NY",
    zipCode: "10001",
    emergencyContact: "Jane Doe",
    emergencyPhone: "(555) 987-6543",
    emergencyRelation: "Spouse",
    allergies: "Penicillin",
    medicalConditions: "Hypertension, Asthma",
    medications: "Lisinopril 10mg, Albuterol inhaler",
    insuranceProvider: "Blue Cross Blue Shield",
    insurancePolicyNumber: "XYZ123456789",
    insuranceGroupNumber: "G-987654",
  })

  // Notification settings state
  const [notifications, setNotifications] = useState({
    emailAppointmentReminders: true,
    smsAppointmentReminders: true,
    emailPrescriptionRefills: true,
    smsPrescriptionRefills: false,
    emailTestResults: true,
    smsTestResults: false,
    emailNewsletter: false,
  })

  // Password change state
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  })

  // Security log data
  const securityLogs = [
    {
      id: 1,
      action: "Login",
      device: "Chrome on Windows",
      location: "New York, NY",
      ip: "192.168.1.1",
      date: "May 20, 2023, 10:30 AM",
    },
    {
      id: 2,
      action: "Password Changed",
      device: "Chrome on Windows",
      location: "New York, NY",
      ip: "192.168.1.1",
      date: "May 15, 2023, 2:45 PM",
    },
    {
      id: 3,
      action: "Login",
      device: "Safari on iPhone",
      location: "New York, NY",
      ip: "192.168.1.2",
      date: "May 12, 2023, 8:15 AM",
    },
    {
      id: 4,
      action: "Profile Updated",
      device: "Chrome on Windows",
      location: "New York, NY",
      ip: "192.168.1.1",
      date: "May 10, 2023, 11:20 AM",
    },
    {
      id: 5,
      action: "Login",
      device: "Chrome on Windows",
      location: "New York, NY",
      ip: "192.168.1.1",
      date: "May 8, 2023, 9:05 AM",
    },
  ]

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setProfile({
      ...profile,
      [name]: value,
    })
  }

  const handleNotificationChange = (key: string, checked: boolean) => {
    setNotifications({
      ...notifications,
      [key]: checked,
    })
  }

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setPasswordData({
      ...passwordData,
      [name]: value,
    })
  }

  const handleSaveProfile = () => {
    setIsEditing(false)
    toast({
      title: "Profile updated",
      description: "Your profile information has been updated successfully.",
    })
  }

  const handleChangePassword = () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast({
        title: "Passwords don't match",
        description: "New password and confirm password must match.",
        variant: "destructive",
      })
      return
    }

    if (passwordData.newPassword.length < 8) {
      toast({
        title: "Password too short",
        description: "Password must be at least 8 characters long.",
        variant: "destructive",
      })
      return
    }

    setShowChangePasswordDialog(false)
    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    })

    toast({
      title: "Password changed",
      description: "Your password has been changed successfully.",
    })
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  }

  return (
    <motion.div className="space-y-6" initial="hidden" animate="visible" variants={containerVariants}>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <motion.div variants={itemVariants}>
          <h1 className="text-2xl font-bold tracking-tight">Profile</h1>
          <p className="text-gray-500">Manage your account settings and preferences</p>
        </motion.div>
        <motion.div variants={itemVariants}>
          {isEditing ? (
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                Cancel
              </Button>
              <Button className="bg-cyan-600 hover:bg-cyan-700" onClick={handleSaveProfile}>
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </div>
          ) : (
            <Button onClick={() => setIsEditing(true)}>
              <Edit className="h-4 w-4 mr-2" />
              Edit Profile
            </Button>
          )}
        </motion.div>
      </div>

      <motion.div variants={itemVariants}>
        <Tabs defaultValue="personal">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="personal">Personal Info</TabsTrigger>
            <TabsTrigger value="medical">Medical Info</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="personal" className="mt-6 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>Manage your personal details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex flex-col items-center sm:flex-row sm:items-start gap-6">
                  <div className="relative">
                    <Avatar className="h-24 w-24">
                      <AvatarImage src={placeholderImages.patients[0] || "/placeholder.svg"} alt="Profile" />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    {isEditing && (
                      <div className="absolute -bottom-2 -right-2">
                        <Button size="sm" variant="outline" className="rounded-full h-8 w-8 p-0">
                          <Camera className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          name="firstName"
                          value={profile.firstName}
                          onChange={handleProfileChange}
                          disabled={!isEditing}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          name="lastName"
                          value={profile.lastName}
                          onChange={handleProfileChange}
                          disabled={!isEditing}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={profile.email}
                          onChange={handleProfileChange}
                          disabled={!isEditing}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                          id="phone"
                          name="phone"
                          value={profile.phone}
                          onChange={handleProfileChange}
                          disabled={!isEditing}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="dateOfBirth">Date of Birth</Label>
                        <Input
                          id="dateOfBirth"
                          name="dateOfBirth"
                          type="date"
                          value={profile.dateOfBirth}
                          onChange={handleProfileChange}
                          disabled={!isEditing}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="gender">Gender</Label>
                        <Select
                          value={profile.gender}
                          onValueChange={(value) => setProfile({ ...profile, gender: value })}
                          disabled={!isEditing}
                        >
                          <SelectTrigger id="gender">
                            <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="male">Male</SelectItem>
                            <SelectItem value="female">Female</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                            <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium mb-4">Address Information</h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="address">Street Address</Label>
                      <Input
                        id="address"
                        name="address"
                        value={profile.address}
                        onChange={handleProfileChange}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="city">City</Label>
                        <Input
                          id="city"
                          name="city"
                          value={profile.city}
                          onChange={handleProfileChange}
                          disabled={!isEditing}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="state">State</Label>
                        <Input
                          id="state"
                          name="state"
                          value={profile.state}
                          onChange={handleProfileChange}
                          disabled={!isEditing}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="zipCode">ZIP Code</Label>
                        <Input
                          id="zipCode"
                          name="zipCode"
                          value={profile.zipCode}
                          onChange={handleProfileChange}
                          disabled={!isEditing}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium mb-4">Emergency Contact</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="emergencyContact">Name</Label>
                      <Input
                        id="emergencyContact"
                        name="emergencyContact"
                        value={profile.emergencyContact}
                        onChange={handleProfileChange}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="emergencyPhone">Phone</Label>
                      <Input
                        id="emergencyPhone"
                        name="emergencyPhone"
                        value={profile.emergencyPhone}
                        onChange={handleProfileChange}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="emergencyRelation">Relationship</Label>
                      <Input
                        id="emergencyRelation"
                        name="emergencyRelation"
                        value={profile.emergencyRelation}
                        onChange={handleProfileChange}
                        disabled={!isEditing}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="medical" className="mt-6 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Medical Information</CardTitle>
                <CardDescription>Manage your medical details and insurance information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-medium mb-4">Health Information</h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="allergies">Allergies</Label>
                      <Textarea
                        id="allergies"
                        name="allergies"
                        value={profile.allergies}
                        onChange={handleProfileChange}
                        disabled={!isEditing}
                        placeholder="List any allergies you have"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="medicalConditions">Medical Conditions</Label>
                      <Textarea
                        id="medicalConditions"
                        name="medicalConditions"
                        value={profile.medicalConditions}
                        onChange={handleProfileChange}
                        disabled={!isEditing}
                        placeholder="List any medical conditions you have"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="medications">Current Medications</Label>
                      <Textarea
                        id="medications"
                        name="medications"
                        value={profile.medications}
                        onChange={handleProfileChange}
                        disabled={!isEditing}
                        placeholder="List any medications you are currently taking"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium mb-4">Insurance Information</h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="insuranceProvider">Insurance Provider</Label>
                      <Input
                        id="insuranceProvider"
                        name="insuranceProvider"
                        value={profile.insuranceProvider}
                        onChange={handleProfileChange}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="insurancePolicyNumber">Policy Number</Label>
                        <Input
                          id="insurancePolicyNumber"
                          name="insurancePolicyNumber"
                          value={profile.insurancePolicyNumber}
                          onChange={handleProfileChange}
                          disabled={!isEditing}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="insuranceGroupNumber">Group Number</Label>
                        <Input
                          id="insuranceGroupNumber"
                          name="insuranceGroupNumber"
                          value={profile.insuranceGroupNumber}
                          onChange={handleProfileChange}
                          disabled={!isEditing}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <div className="flex items-center text-sm text-gray-500">
                  <Lock className="h-4 w-4 mr-1" />
                  Your medical information is encrypted and secure
                </div>
                {isEditing && (
                  <Button className="bg-cyan-600 hover:bg-cyan-700" onClick={handleSaveProfile}>
                    Save Changes
                  </Button>
                )}
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="mt-6 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>Manage how you receive notifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="emailAppointmentReminders">Email Appointment Reminders</Label>
                      <p className="text-sm text-gray-500">Receive email reminders about upcoming appointments</p>
                    </div>
                    <Switch
                      id="emailAppointmentReminders"
                      checked={notifications.emailAppointmentReminders}
                      onCheckedChange={(checked) => handleNotificationChange("emailAppointmentReminders", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="smsAppointmentReminders">SMS Appointment Reminders</Label>
                      <p className="text-sm text-gray-500">
                        Receive text message reminders about upcoming appointments
                      </p>
                    </div>
                    <Switch
                      id="smsAppointmentReminders"
                      checked={notifications.smsAppointmentReminders}
                      onCheckedChange={(checked) => handleNotificationChange("smsAppointmentReminders", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="emailPrescriptionRefills">Email Prescription Refills</Label>
                      <p className="text-sm text-gray-500">Receive email notifications about prescription refills</p>
                    </div>
                    <Switch
                      id="emailPrescriptionRefills"
                      checked={notifications.emailPrescriptionRefills}
                      onCheckedChange={(checked) => handleNotificationChange("emailPrescriptionRefills", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="smsPrescriptionRefills">SMS Prescription Refills</Label>
                      <p className="text-sm text-gray-500">
                        Receive text message notifications about prescription refills
                      </p>
                    </div>
                    <Switch
                      id="smsPrescriptionRefills"
                      checked={notifications.smsPrescriptionRefills}
                      onCheckedChange={(checked) => handleNotificationChange("smsPrescriptionRefills", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="emailTestResults">Email Test Results</Label>
                      <p className="text-sm text-gray-500">
                        Receive email notifications when test results are available
                      </p>
                    </div>
                    <Switch
                      id="emailTestResults"
                      checked={notifications.emailTestResults}
                      onCheckedChange={(checked) => handleNotificationChange("emailTestResults", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="smsTestResults">SMS Test Results</Label>
                      <p className="text-sm text-gray-500">
                        Receive text message notifications when test results are available
                      </p>
                    </div>
                    <Switch
                      id="smsTestResults"
                      checked={notifications.smsTestResults}
                      onCheckedChange={(checked) => handleNotificationChange("smsTestResults", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="emailNewsletter">Email Newsletter</Label>
                      <p className="text-sm text-gray-500">Receive email newsletters with health tips and updates</p>
                    </div>
                    <Switch
                      id="emailNewsletter"
                      checked={notifications.emailNewsletter}
                      onCheckedChange={(checked) => handleNotificationChange("emailNewsletter", checked)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Security</CardTitle>
                <CardDescription>Manage your account security settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <h3 className="font-medium">Password</h3>
                    <p className="text-sm text-gray-500">Change your account password</p>
                  </div>
                  <Button variant="outline" onClick={() => setShowChangePasswordDialog(true)}>
                    Change Password
                  </Button>
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <h3 className="font-medium">Two-Factor Authentication</h3>
                    <p className="text-sm text-gray-500">Add an extra layer of security to your account</p>
                  </div>
                  <Button variant="outline">Enable</Button>
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <h3 className="font-medium">Security Log</h3>
                    <p className="text-sm text-gray-500">View your account activity and security events</p>
                  </div>
                  <Button variant="outline" onClick={() => setShowSecurityLogDialog(true)}>
                    View Log
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Account</CardTitle>
                <CardDescription>Manage your account settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <h3 className="font-medium">Delete Account</h3>
                    <p className="text-sm text-gray-500">Permanently delete your account and all associated data</p>
                  </div>
                  <Button variant="destructive">Delete Account</Button>
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <h3 className="font-medium">Sign Out</h3>
                    <p className="text-sm text-gray-500">Sign out of your account on this device</p>
                  </div>
                  <Button variant="outline" asChild>
                    <a href="/login">
                      <LogOut className="h-4 w-4 mr-2" />
                      Sign Out
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>

      {/* Change Password Dialog */}
      <Dialog open={showChangePasswordDialog} onOpenChange={setShowChangePasswordDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Change Password</DialogTitle>
            <DialogDescription>
              Enter your current password and a new password to change your password.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="currentPassword">Current Password</Label>
              <Input
                id="currentPassword"
                name="currentPassword"
                type="password"
                value={passwordData.currentPassword}
                onChange={handlePasswordChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="newPassword">New Password</Label>
              <Input
                id="newPassword"
                name="newPassword"
                type="password"
                value={passwordData.newPassword}
                onChange={handlePasswordChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm New Password</Label>
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={passwordData.confirmPassword}
                onChange={handlePasswordChange}
              />
            </div>
            <div className="flex items-center text-sm text-gray-500">
              <Shield className="h-4 w-4 mr-1" />
              Password must be at least 8 characters long
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowChangePasswordDialog(false)}>
              Cancel
            </Button>
            <Button
              className="bg-cyan-600 hover:bg-cyan-700"
              onClick={handleChangePassword}
              disabled={!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword}
            >
              <Key className="h-4 w-4 mr-2" />
              Change Password
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Security Log Dialog */}
      <Dialog open={showSecurityLogDialog} onOpenChange={setShowSecurityLogDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Security Log</DialogTitle>
            <DialogDescription>Recent security events and account activity</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4 max-h-[400px] overflow-y-auto">
            {securityLogs.map((log) => (
              <div key={log.id} className="border-b pb-4 last:border-0 last:pb-0">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-medium">{log.action}</h4>
                    <p className="text-sm text-gray-500">{log.device}</p>
                    <p className="text-sm text-gray-500">
                      {log.location} • IP: {log.ip}
                    </p>
                  </div>
                  <p className="text-sm text-gray-500">{log.date}</p>
                </div>
              </div>
            ))}
          </div>
          <DialogFooter>
            <Button onClick={() => setShowSecurityLogDialog(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  )
}

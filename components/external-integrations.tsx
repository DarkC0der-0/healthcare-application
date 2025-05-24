"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { AnimatedCard } from "./animated-card"
import { Link, CalendarIcon, FileText, Activity, Smartphone, Check, RefreshCw, Settings, Plus } from "lucide-react"

export function ExternalIntegrations() {
  const [activeTab, setActiveTab] = useState("ehr")
  const [ehrConnected, setEhrConnected] = useState(false)
  const [labConnected, setLabConnected] = useState(false)
  const [calendarConnected, setCalendarConnected] = useState(false)
  const [deviceConnected, setDeviceConnected] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)

  const handleConnect = (integrationType) => {
    setIsConnecting(true)

    // Simulate connection process
    setTimeout(() => {
      switch (integrationType) {
        case "ehr":
          setEhrConnected(true)
          break
        case "lab":
          setLabConnected(true)
          break
        case "calendar":
          setCalendarConnected(true)
          break
        case "device":
          setDeviceConnected(true)
          break
      }
      setIsConnecting(false)
    }, 2000)
  }

  const handleDisconnect = (integrationType) => {
    setIsConnecting(true)

    // Simulate disconnection process
    setTimeout(() => {
      switch (integrationType) {
        case "ehr":
          setEhrConnected(false)
          break
        case "lab":
          setLabConnected(false)
          break
        case "calendar":
          setCalendarConnected(false)
          break
        case "device":
          setDeviceConnected(false)
          break
      }
      setIsConnecting(false)
    }, 1000)
  }

  return (
    <AnimatedCard>
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Link className="h-5 w-5" />
            External Integrations
          </CardTitle>
          <CardDescription>Connect with external systems and services</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="ehr" value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-4 mb-6">
              <TabsTrigger value="ehr">EHR/EMR</TabsTrigger>
              <TabsTrigger value="lab">Lab Results</TabsTrigger>
              <TabsTrigger value="calendar">Calendar</TabsTrigger>
              <TabsTrigger value="device">Health Devices</TabsTrigger>
            </TabsList>

            <TabsContent value="ehr">
              <div className="space-y-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-medium">Electronic Health Records</h3>
                    <p className="text-sm text-gray-500 mt-1">
                      Connect to your existing EHR/EMR system to sync patient records
                    </p>
                  </div>
                  <Badge variant={ehrConnected ? "success" : "outline"}>
                    {ehrConnected ? "Connected" : "Not Connected"}
                  </Badge>
                </div>

                {ehrConnected ? (
                  <div className="space-y-4">
                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <FileText className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-medium">Epic Systems</h4>
                            <p className="text-sm text-gray-500">Connected on May 15, 2023</p>
                          </div>
                        </div>
                        <Badge variant="outline" className="bg-green-50">
                          <Check className="h-3 w-3 mr-1" /> Active
                        </Badge>
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500">Last sync</p>
                          <p className="font-medium">Today, 2:30 PM</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Records synced</p>
                          <p className="font-medium">820 patients</p>
                        </div>
                      </div>

                      <div className="mt-4 flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1">
                          <RefreshCw className="h-4 w-4 mr-2" /> Sync Now
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1">
                          <Settings className="h-4 w-4 mr-2" /> Settings
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 text-red-500 hover:text-red-600"
                          onClick={() => handleDisconnect("ehr")}
                          disabled={isConnecting}
                        >
                          Disconnect
                        </Button>
                      </div>
                    </div>

                    <div className="border rounded-lg p-4 border-dashed">
                      <div className="flex items-center justify-center py-6">
                        <Button variant="outline">
                          <Plus className="h-4 w-4 mr-2" /> Add Another EHR Connection
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="border rounded-lg p-4">
                      <h4 className="font-medium mb-2">Select EHR/EMR System</h4>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        <div className="border rounded-lg p-3 cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
                          <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center mb-2">
                            <FileText className="h-4 w-4 text-blue-600" />
                          </div>
                          <p className="font-medium">Epic Systems</p>
                        </div>
                        <div className="border rounded-lg p-3 cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
                          <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center mb-2">
                            <FileText className="h-4 w-4 text-green-600" />
                          </div>
                          <p className="font-medium">Cerner</p>
                        </div>
                        <div className="border rounded-lg p-3 cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
                          <div className="h-8 w-8 bg-purple-100 rounded-full flex items-center justify-center mb-2">
                            <FileText className="h-4 w-4 text-purple-600" />
                          </div>
                          <p className="font-medium">Allscripts</p>
                        </div>
                        <div className="border rounded-lg p-3 cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
                          <div className="h-8 w-8 bg-orange-100 rounded-full flex items-center justify-center mb-2">
                            <FileText className="h-4 w-4 text-orange-600" />
                          </div>
                          <p className="font-medium">NextGen</p>
                        </div>
                        <div className="border rounded-lg p-3 cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
                          <div className="h-8 w-8 bg-red-100 rounded-full flex items-center justify-center mb-2">
                            <FileText className="h-4 w-4 text-red-600" />
                          </div>
                          <p className="font-medium">eClinicalWorks</p>
                        </div>
                        <div className="border rounded-lg p-3 cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
                          <div className="h-8 w-8 bg-gray-100 rounded-full flex items-center justify-center mb-2">
                            <Plus className="h-4 w-4 text-gray-600" />
                          </div>
                          <p className="font-medium">Other</p>
                        </div>
                      </div>
                    </div>

                    <div className="border rounded-lg p-4">
                      <h4 className="font-medium mb-4">Connection Details</h4>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="api-url">API URL</Label>
                            <Input id="api-url" placeholder="https://api.ehrsystem.com" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="api-key">API Key</Label>
                            <Input id="api-key" type="password" placeholder="Enter your API key" />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <Label htmlFor="auto-sync">Auto-sync records</Label>
                            <Switch id="auto-sync" defaultChecked />
                          </div>
                          <p className="text-xs text-gray-500">Automatically sync patient records every 24 hours</p>
                        </div>

                        <Button className="w-full" onClick={() => handleConnect("ehr")} disabled={isConnecting}>
                          {isConnecting ? "Connecting..." : "Connect EHR System"}
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="lab">
              <div className="space-y-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-medium">Lab Results Integration</h3>
                    <p className="text-sm text-gray-500 mt-1">
                      Connect to laboratory systems to receive patient test results
                    </p>
                  </div>
                  <Badge variant={labConnected ? "success" : "outline"}>
                    {labConnected ? "Connected" : "Not Connected"}
                  </Badge>
                </div>

                {labConnected ? (
                  <div className="space-y-4">
                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 bg-green-100 rounded-full flex items-center justify-center">
                            <Activity className="h-5 w-5 text-green-600" />
                          </div>
                          <div>
                            <h4 className="font-medium">LabCorp</h4>
                            <p className="text-sm text-gray-500">Connected on May 10, 2023</p>
                          </div>
                        </div>
                        <Badge variant="outline" className="bg-green-50">
                          <Check className="h-3 w-3 mr-1" /> Active
                        </Badge>
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500">Last result received</p>
                          <p className="font-medium">Today, 11:45 AM</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Results received</p>
                          <p className="font-medium">156 this month</p>
                        </div>
                      </div>

                      <div className="mt-4 flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1">
                          <RefreshCw className="h-4 w-4 mr-2" /> Check for New Results
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1">
                          <Settings className="h-4 w-4 mr-2" /> Settings
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 text-red-500 hover:text-red-600"
                          onClick={() => handleDisconnect("lab")}
                          disabled={isConnecting}
                        >
                          Disconnect
                        </Button>
                      </div>
                    </div>

                    <div className="border rounded-lg p-4 border-dashed">
                      <div className="flex items-center justify-center py-6">
                        <Button variant="outline">
                          <Plus className="h-4 w-4 mr-2" /> Add Another Lab Connection
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="border rounded-lg p-4">
                      <h4 className="font-medium mb-2">Select Lab System</h4>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        <div className="border rounded-lg p-3 cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
                          <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center mb-2">
                            <Activity className="h-4 w-4 text-green-600" />
                          </div>
                          <p className="font-medium">LabCorp</p>
                        </div>
                        <div className="border rounded-lg p-3 cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
                          <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center mb-2">
                            <Activity className="h-4 w-4 text-blue-600" />
                          </div>
                          <p className="font-medium">Quest Diagnostics</p>
                        </div>
                        <div className="border rounded-lg p-3 cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
                          <div className="h-8 w-8 bg-purple-100 rounded-full flex items-center justify-center mb-2">
                            <Activity className="h-4 w-4 text-purple-600" />
                          </div>
                          <p className="font-medium">Mayo Clinic Labs</p>
                        </div>
                        <div className="border rounded-lg p-3 cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
                          <div className="h-8 w-8 bg-gray-100 rounded-full flex items-center justify-center mb-2">
                            <Plus className="h-4 w-4 text-gray-600" />
                          </div>
                          <p className="font-medium">Other</p>
                        </div>
                      </div>
                    </div>

                    <div className="border rounded-lg p-4">
                      <h4 className="font-medium mb-4">Connection Details</h4>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="api-url">API URL</Label>
                            <Input id="api-url" placeholder="https://api.labcorp.com" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="api-key">API Key</Label>
                            <Input id="api-key" type="password" placeholder="Enter your API key" />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <Label htmlFor="auto-sync">Auto-sync results</Label>
                            <Switch id="auto-sync" defaultChecked />
                          </div>
                          <p className="text-xs text-gray-500">Automatically sync lab results every 24 hours</p>
                        </div>

                        <Button className="w-full" onClick={() => handleConnect("lab")} disabled={isConnecting}>
                          {isConnecting ? "Connecting..." : "Connect Lab System"}
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="calendar">
              <div className="space-y-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-medium">Calendar Integration</h3>
                    <p className="text-sm text-gray-500 mt-1">Connect to calendar systems to manage appointments</p>
                  </div>
                  <Badge variant={calendarConnected ? "success" : "outline"}>
                    {calendarConnected ? "Connected" : "Not Connected"}
                  </Badge>
                </div>

                {calendarConnected ? (
                  <div className="space-y-4">
                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <CalendarIcon className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-medium">Google Calendar</h4>
                            <p className="text-sm text-gray-500">Connected on May 20, 2023</p>
                          </div>
                        </div>
                        <Badge variant="outline" className="bg-green-50">
                          <Check className="h-3 w-3 mr-1" /> Active
                        </Badge>
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500">Last appointment synced</p>
                          <p className="font-medium">Today, 3:15 PM</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Appointments synced</p>
                          <p className="font-medium">234 this month</p>
                        </div>
                      </div>

                      <div className="mt-4 flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1">
                          <RefreshCw className="h-4 w-4 mr-2" /> Sync Now
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1">
                          <Settings className="h-4 w-4 mr-2" /> Settings
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 text-red-500 hover:text-red-600"
                          onClick={() => handleDisconnect("calendar")}
                          disabled={isConnecting}
                        >
                          Disconnect
                        </Button>
                      </div>
                    </div>

                    <div className="border rounded-lg p-4 border-dashed">
                      <div className="flex items-center justify-center py-6">
                        <Button variant="outline">
                          <Plus className="h-4 w-4 mr-2" /> Add Another Calendar Connection
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="border rounded-lg p-4">
                      <h4 className="font-medium mb-2">Select Calendar System</h4>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        <div className="border rounded-lg p-3 cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
                          <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center mb-2">
                            <CalendarIcon className="h-4 w-4 text-blue-600" />
                          </div>
                          <p className="font-medium">Google Calendar</p>
                        </div>
                        <div className="border rounded-lg p-3 cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
                          <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center mb-2">
                            <CalendarIcon className="h-4 w-4 text-green-600" />
                          </div>
                          <p className="font-medium">Outlook Calendar</p>
                        </div>
                        <div className="border rounded-lg p-3 cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
                          <div className="h-8 w-8 bg-purple-100 rounded-full flex items-center justify-center mb-2">
                            <CalendarIcon className="h-4 w-4 text-purple-600" />
                          </div>
                          <p className="font-medium">Apple Calendar</p>
                        </div>
                        <div className="border rounded-lg p-3 cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
                          <div className="h-8 w-8 bg-gray-100 rounded-full flex items-center justify-center mb-2">
                            <Plus className="h-4 w-4 text-gray-600" />
                          </div>
                          <p className="font-medium">Other</p>
                        </div>
                      </div>
                    </div>

                    <div className="border rounded-lg p-4">
                      <h4 className="font-medium mb-4">Connection Details</h4>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="api-url">API URL</Label>
                            <Input id="api-url" placeholder="https://api.calendar.com" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="api-key">API Key</Label>
                            <Input id="api-key" type="password" placeholder="Enter your API key" />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <Label htmlFor="auto-sync">Auto-sync appointments</Label>
                            <Switch id="auto-sync" defaultChecked />
                          </div>
                          <p className="text-xs text-gray-500">Automatically sync appointments every 24 hours</p>
                        </div>

                        <Button className="w-full" onClick={() => handleConnect("calendar")} disabled={isConnecting}>
                          {isConnecting ? "Connecting..." : "Connect Calendar System"}
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="device">
              <div className="space-y-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-medium">Health Devices Integration</h3>
                    <p className="text-sm text-gray-500 mt-1">Connect to health devices to monitor patient data</p>
                  </div>
                  <Badge variant={deviceConnected ? "success" : "outline"}>
                    {deviceConnected ? "Connected" : "Not Connected"}
                  </Badge>
                </div>

                {deviceConnected ? (
                  <div className="space-y-4">
                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <Smartphone className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-medium">Fitbit</h4>
                            <p className="text-sm text-gray-500">Connected on May 25, 2023</p>
                          </div>
                        </div>
                        <Badge variant="outline" className="bg-green-50">
                          <Check className="h-3 w-3 mr-1" /> Active
                        </Badge>
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500">Last data received</p>
                          <p className="font-medium">Today, 4:00 PM</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Data points received</p>
                          <p className="font-medium">789 this month</p>
                        </div>
                      </div>

                      <div className="mt-4 flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1">
                          <RefreshCw className="h-4 w-4 mr-2" /> Sync Now
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1">
                          <Settings className="h-4 w-4 mr-2" /> Settings
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 text-red-500 hover:text-red-600"
                          onClick={() => handleDisconnect("device")}
                          disabled={isConnecting}
                        >
                          Disconnect
                        </Button>
                      </div>
                    </div>

                    <div className="border rounded-lg p-4 border-dashed">
                      <div className="flex items-center justify-center py-6">
                        <Button variant="outline">
                          <Plus className="h-4 w-4 mr-2" /> Add Another Device Connection
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="border rounded-lg p-4">
                      <h4 className="font-medium mb-2">Select Health Device</h4>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        <div className="border rounded-lg p-3 cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
                          <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center mb-2">
                            <Smartphone className="h-4 w-4 text-blue-600" />
                          </div>
                          <p className="font-medium">Fitbit</p>
                        </div>
                        <div className="border rounded-lg p-3 cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
                          <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center mb-2">
                            <Smartphone className="h-4 w-4 text-green-600" />
                          </div>
                          <p className="font-medium">Apple Watch</p>
                        </div>
                        <div className="border rounded-lg p-3 cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
                          <div className="h-8 w-8 bg-purple-100 rounded-full flex items-center justify-center mb-2">
                            <Smartphone className="h-4 w-4 text-purple-600" />
                          </div>
                          <p className="font-medium">Garmin</p>
                        </div>
                        <div className="border rounded-lg p-3 cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
                          <div className="h-8 w-8 bg-gray-100 rounded-full flex items-center justify-center mb-2">
                            <Plus className="h-4 w-4 text-gray-600" />
                          </div>
                          <p className="font-medium">Other</p>
                        </div>
                      </div>
                    </div>

                    <div className="border rounded-lg p-4">
                      <h4 className="font-medium mb-4">Connection Details</h4>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="api-url">API URL</Label>
                            <Input id="api-url" placeholder="https://api.fitbit.com" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="api-key">API Key</Label>
                            <Input id="api-key" type="password" placeholder="Enter your API key" />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <Label htmlFor="auto-sync">Auto-sync data</Label>
                            <Switch id="auto-sync" defaultChecked />
                          </div>
                          <p className="text-xs text-gray-500">Automatically sync health data every hour</p>
                        </div>

                        <Button className="w-full" onClick={() => handleConnect("device")} disabled={isConnecting}>
                          {isConnecting ? "Connecting..." : "Connect Health Device"}
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </AnimatedCard>
  )
}

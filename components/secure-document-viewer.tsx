"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  FileText,
  Download,
  Eye,
  Lock,
  Search,
  Share2,
  FileUp,
  Filter,
  SortAsc,
  SortDesc,
  Calendar,
  ImageIcon,
  FileSpreadsheet,
  FileIcon as FilePdf,
  File,
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { logAuditEvent, AuditEventType } from "@/lib/audit-logger"

// Mock documents data
const mockDocuments = [
  {
    id: "doc-1",
    name: "Blood Test Results.pdf",
    type: "application/pdf",
    size: "1.2 MB",
    category: "Lab Results",
    uploadedBy: "Dr. Smith",
    uploadedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(), // 2 days ago
    status: "Reviewed",
    isEncrypted: true,
  },
  {
    id: "doc-2",
    name: "Chest X-Ray.jpg",
    type: "image/jpeg",
    size: "3.5 MB",
    category: "Imaging",
    uploadedBy: "Dr. Johnson",
    uploadedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(), // 5 days ago
    status: "New",
    isEncrypted: true,
  },
  {
    id: "doc-3",
    name: "Medical History.docx",
    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    size: "450 KB",
    category: "Records",
    uploadedBy: "Dr. Patel",
    uploadedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(), // 10 days ago
    status: "Reviewed",
    isEncrypted: true,
  },
  {
    id: "doc-4",
    name: "Prescription.pdf",
    type: "application/pdf",
    size: "125 KB",
    category: "Medications",
    uploadedBy: "Dr. Smith",
    uploadedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1).toISOString(), // 1 day ago
    status: "New",
    isEncrypted: true,
  },
  {
    id: "doc-5",
    name: "ECG Results.png",
    type: "image/png",
    size: "2.1 MB",
    category: "Cardiology",
    uploadedBy: "Dr. Johnson",
    uploadedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(), // 3 days ago
    status: "Reviewed",
    isEncrypted: true,
  },
]

export function SecureDocumentViewer() {
  const [documents, setDocuments] = useState(mockDocuments)
  const [activeTab, setActiveTab] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [sortField, setSortField] = useState("uploadedAt")
  const [sortDirection, setSortDirection] = useState("desc")
  const [selectedDocument, setSelectedDocument] = useState(null)
  const [showDocumentDialog, setShowDocumentDialog] = useState(false)
  const [isUploading, setIsUploading] = useState(false)

  // Filter documents based on active tab and search query
  const filteredDocuments = documents.filter((doc) => {
    // Filter by tab
    if (activeTab !== "all" && doc.category.toLowerCase() !== activeTab) {
      return false
    }

    // Filter by search query
    if (searchQuery && !doc.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false
    }

    return true
  })

  // Sort documents
  const sortedDocuments = [...filteredDocuments].sort((a, b) => {
    let comparison = 0

    if (sortField === "name") {
      comparison = a.name.localeCompare(b.name)
    } else if (sortField === "uploadedAt") {
      comparison = new Date(a.uploadedAt).getTime() - new Date(b.uploadedAt).getTime()
    } else if (sortField === "size") {
      const sizeA = parseFileSize(a.size)
      const sizeB = parseFileSize(b.size)
      comparison = sizeA - sizeB
    }

    return sortDirection === "asc" ? comparison : -comparison
  })

  const parseFileSize = (sizeStr) => {
    const size = Number.parseFloat(sizeStr.split(" ")[0])
    const unit = sizeStr.split(" ")[1]

    if (unit === "KB") return size * 1024
    if (unit === "MB") return size * 1024 * 1024
    if (unit === "GB") return size * 1024 * 1024 * 1024
    return size
  }

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  const handleViewDocument = (document) => {
    setSelectedDocument(document)
    setShowDocumentDialog(true)

    // Log audit event
    logAuditEvent({
      userId: "current-user",
      userRole: "Patient",
      eventType: AuditEventType.VIEW_RECORD,
      resourceType: "Document",
      resourceId: document.id,
      action: "View Document",
      ipAddress: "127.0.0.1",
      userAgent: navigator.userAgent,
      status: "SUCCESS",
      details: `Viewed document: ${document.name}`,
    })
  }

  const handleDownloadDocument = (document) => {
    // In a real app, we would decrypt and download the document
    console.log(`Downloading document: ${document.name}`)

    // Log audit event
    logAuditEvent({
      userId: "current-user",
      userRole: "Patient",
      eventType: AuditEventType.EXPORT_DATA,
      resourceType: "Document",
      resourceId: document.id,
      action: "Download Document",
      ipAddress: "127.0.0.1",
      userAgent: navigator.userAgent,
      status: "SUCCESS",
      details: `Downloaded document: ${document.name}`,
    })
  }

  const handleShareDocument = (document) => {
    // In a real app, we would show a sharing dialog
    console.log(`Sharing document: ${document.name}`)

    // Log audit event
    logAuditEvent({
      userId: "current-user",
      userRole: "Patient",
      eventType: AuditEventType.SHARE_RECORD,
      resourceType: "Document",
      resourceId: document.id,
      action: "Share Document",
      ipAddress: "127.0.0.1",
      userAgent: navigator.userAgent,
      status: "SUCCESS",
      details: `Shared document: ${document.name}`,
    })
  }

  const getFileIcon = (fileType) => {
    if (fileType.includes("pdf")) {
      return <FilePdf className="h-5 w-5 text-red-500" />
    } else if (fileType.includes("image")) {
      return <ImageIcon className="h-5 w-5 text-blue-500" />
    } else if (fileType.includes("spreadsheet") || fileType.includes("excel")) {
      return <FileSpreadsheet className="h-5 w-5 text-green-500" />
    } else if (fileType.includes("word")) {
      return <FileText className="h-5 w-5 text-cyan-500" />
    } else {
      return <File className="h-5 w-5 text-gray-500" />
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle>Secure Documents</CardTitle>
            <CardDescription>View and manage your encrypted medical documents</CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button>
              <FileUp className="h-4 w-4 mr-2" />
              Upload
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
              <Input
                placeholder="Search documents..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full sm:w-auto">
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="lab results">Lab Results</TabsTrigger>
                <TabsTrigger value="imaging">Imaging</TabsTrigger>
                <TabsTrigger value="medications">Medications</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <div className="rounded-md border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[300px]">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="font-medium p-0 hover:bg-transparent"
                      onClick={() => handleSort("name")}
                    >
                      Document
                      {sortField === "name" &&
                        (sortDirection === "asc" ? (
                          <SortAsc className="ml-2 h-4 w-4 inline" />
                        ) : (
                          <SortDesc className="ml-2 h-4 w-4 inline" />
                        ))}
                    </Button>
                  </TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="font-medium p-0 hover:bg-transparent"
                      onClick={() => handleSort("uploadedAt")}
                    >
                      Date
                      {sortField === "uploadedAt" &&
                        (sortDirection === "asc" ? (
                          <SortAsc className="ml-2 h-4 w-4 inline" />
                        ) : (
                          <SortDesc className="ml-2 h-4 w-4 inline" />
                        ))}
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="font-medium p-0 hover:bg-transparent"
                      onClick={() => handleSort("size")}
                    >
                      Size
                      {sortField === "size" &&
                        (sortDirection === "asc" ? (
                          <SortAsc className="ml-2 h-4 w-4 inline" />
                        ) : (
                          <SortDesc className="ml-2 h-4 w-4 inline" />
                        ))}
                    </Button>
                  </TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <AnimatePresence>
                  {sortedDocuments.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="h-24 text-center">
                        No documents found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    sortedDocuments.map((document, index) => (
                      <motion.tr
                        key={document.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2, delay: index * 0.05 }}
                        className="border-b"
                      >
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            {getFileIcon(document.type)}
                            <div>
                              <div className="font-medium">{document.name}</div>
                              <div className="text-xs text-gray-500">Uploaded by {document.uploadedBy}</div>
                            </div>
                            {document.isEncrypted && <Lock className="h-3 w-3 text-green-600" />}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{document.category}</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3 text-gray-500" />
                            <span>{formatDate(document.uploadedAt)}</span>
                          </div>
                        </TableCell>
                        <TableCell>{document.size}</TableCell>
                        <TableCell>
                          <Badge
                            variant={document.status === "New" ? "default" : "secondary"}
                            className={document.status === "New" ? "bg-cyan-600" : ""}
                          >
                            {document.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button variant="ghost" size="icon" onClick={() => handleViewDocument(document)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => handleDownloadDocument(document)}>
                              <Download className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => handleShareDocument(document)}>
                              <Share2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </motion.tr>
                    ))
                  )}
                </AnimatePresence>
              </TableBody>
            </Table>
          </div>
        </div>
      </CardContent>

      {/* Document Viewer Dialog */}
      <Dialog open={showDocumentDialog} onOpenChange={setShowDocumentDialog}>
        <DialogContent className="max-w-4xl h-[80vh] flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedDocument && getFileIcon(selectedDocument.type)}
              {selectedDocument?.name}
              {selectedDocument?.isEncrypted && (
                <Badge variant="outline" className="ml-2 text-green-600 border-green-600">
                  <Lock className="h-3 w-3 mr-1" />
                  Encrypted
                </Badge>
              )}
            </DialogTitle>
            <DialogDescription>
              {selectedDocument && (
                <div className="flex items-center gap-4 text-sm">
                  <div>Category: {selectedDocument.category}</div>
                  <div>Size: {selectedDocument.size}</div>
                  <div>Uploaded: {formatDate(selectedDocument.uploadedAt)}</div>
                </div>
              )}
            </DialogDescription>
          </DialogHeader>

          <div className="flex-1 bg-gray-100 rounded-md overflow-hidden flex items-center justify-center">
            {/* Document preview would go here */}
            <div className="text-center p-6">
              <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-1">Document Preview</h3>
              <p className="text-gray-500 text-sm mb-4">This is a secure preview of your encrypted document</p>
              <div className="flex justify-center gap-2">
                <Button variant="outline" onClick={() => handleDownloadDocument(selectedDocument)}>
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
                <Button onClick={() => handleShareDocument(selectedDocument)}>
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </Card>
  )
}

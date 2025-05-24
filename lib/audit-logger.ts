"use server"

import { hashForLogging } from "./encryption"

// Define audit event types
export enum AuditEventType {
  LOGIN = "LOGIN",
  LOGOUT = "LOGOUT",
  VIEW_RECORD = "VIEW_RECORD",
  CREATE_RECORD = "CREATE_RECORD",
  UPDATE_RECORD = "UPDATE_RECORD",
  DELETE_RECORD = "DELETE_RECORD",
  EXPORT_DATA = "EXPORT_DATA",
  PRINT_RECORD = "PRINT_RECORD",
  SHARE_RECORD = "SHARE_RECORD",
  FAILED_LOGIN = "FAILED_LOGIN",
  PASSWORD_CHANGE = "PASSWORD_CHANGE",
  CONSENT_GIVEN = "CONSENT_GIVEN",
  CONSENT_REVOKED = "CONSENT_REVOKED",
  EMERGENCY_ACCESS = "EMERGENCY_ACCESS",
  SYSTEM_ERROR = "SYSTEM_ERROR",
}

// Define audit log entry interface
export interface AuditLogEntry {
  timestamp: string
  userId: string
  userRole: string
  eventType: AuditEventType
  resourceType: string
  resourceId: string
  action: string
  ipAddress: string
  userAgent: string
  status: "SUCCESS" | "FAILURE"
  details?: string
  reason?: string
}

/**
 * Logs an audit event to the database
 * @param event - The audit event to log
 */
export async function logAuditEvent(event: Omit<AuditLogEntry, "timestamp">): Promise<void> {
  try {
    // Add timestamp
    const logEntry: AuditLogEntry = {
      ...event,
      timestamp: new Date().toISOString(),
    }

    // Hash sensitive identifiers for certain event types
    if (event.eventType === AuditEventType.VIEW_RECORD || event.eventType === AuditEventType.EXPORT_DATA) {
      logEntry.resourceId = hashForLogging(event.resourceId)
    }

    // In a real implementation, this would write to a secure database
    console.log("AUDIT LOG:", logEntry)

    // Here you would typically save to a database
    // await db.auditLogs.create({ data: logEntry });

    // For now, we'll simulate storing in a server-side log
    const fs = require("fs")
    const path = require("path")
    const logDir = path.join(process.cwd(), "logs")

    // Ensure log directory exists
    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir, { recursive: true })
    }

    // Append to log file
    const logFile = path.join(logDir, "audit.log")
    fs.appendFileSync(logFile, JSON.stringify(logEntry) + "\n")
  } catch (error) {
    console.error("Failed to log audit event:", error)
    // Even if logging fails, we don't want to disrupt the user experience
    // But in a production system, this should trigger an alert
  }
}

/**
 * Retrieves audit logs with filtering options
 * @param filters - Filters to apply to the audit logs
 * @returns Filtered audit logs
 */
export async function getAuditLogs(filters: {
  userId?: string
  eventType?: AuditEventType
  resourceType?: string
  resourceId?: string
  startDate?: string
  endDate?: string
  status?: "SUCCESS" | "FAILURE"
  limit?: number
  offset?: number
}): Promise<AuditLogEntry[]> {
  try {
    // In a real implementation, this would query a database
    // return await db.auditLogs.findMany({
    //   where: {
    //     userId: filters.userId,
    //     eventType: filters.eventType,
    //     // ... other filters
    //   },
    //   take: filters.limit || 100,
    //   skip: filters.offset || 0,
    //   orderBy: { timestamp: 'desc' }
    // });

    // For now, we'll simulate reading from a log file
    const fs = require("fs")
    const path = require("path")
    const logFile = path.join(process.cwd(), "logs", "audit.log")

    if (!fs.existsSync(logFile)) {
      return []
    }

    const logs = fs
      .readFileSync(logFile, "utf8")
      .split("\n")
      .filter(Boolean)
      .map((line) => JSON.parse(line))

    // Apply filters
    let filteredLogs = logs

    if (filters.userId) {
      filteredLogs = filteredLogs.filter((log) => log.userId === filters.userId)
    }

    if (filters.eventType) {
      filteredLogs = filteredLogs.filter((log) => log.eventType === filters.eventType)
    }

    if (filters.resourceType) {
      filteredLogs = filteredLogs.filter((log) => log.resourceType === filters.resourceType)
    }

    if (filters.resourceId) {
      filteredLogs = filteredLogs.filter((log) => log.resourceId === filters.resourceId)
    }

    if (filters.status) {
      filteredLogs = filteredLogs.filter((log) => log.status === filters.status)
    }

    if (filters.startDate) {
      const startDate = new Date(filters.startDate).getTime()
      filteredLogs = filteredLogs.filter((log) => new Date(log.timestamp).getTime() >= startDate)
    }

    if (filters.endDate) {
      const endDate = new Date(filters.endDate).getTime()
      filteredLogs = filteredLogs.filter((log) => new Date(log.timestamp).getTime() <= endDate)
    }

    // Sort by timestamp (newest first)
    filteredLogs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())

    // Apply pagination
    const limit = filters.limit || 100
    const offset = filters.offset || 0

    return filteredLogs.slice(offset, offset + limit)
  } catch (error) {
    console.error("Failed to retrieve audit logs:", error)
    throw new Error("Failed to retrieve audit logs")
  }
}

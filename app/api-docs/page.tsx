"use client"

import { useState } from "react"
import SwaggerUI from "swagger-ui-react"
import "swagger-ui-react/swagger-ui.css"

export default function ApiDocs() {
  const [spec] = useState({
    openapi: "3.0.0",
    info: {
      title: "Healthcare App API",
      version: "1.0.0",
      description: "API documentation for the Healthcare Appointment App",
    },
    servers: [
      {
        url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
        description: "Development server",
      },
    ],
    paths: {
      "/api/auth/login": {
        post: {
          summary: "User login",
          tags: ["Authentication"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["email", "password"],
                  properties: {
                    email: {
                      type: "string",
                      format: "email",
                    },
                    password: {
                      type: "string",
                      format: "password",
                    },
                  },
                },
              },
            },
          },
          responses: {
            "200": {
              description: "Login successful",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      user: {
                        $ref: "#/components/schemas/User",
                      },
                      token: {
                        type: "string",
                      },
                    },
                  },
                },
              },
            },
            "401": {
              description: "Invalid credentials",
            },
          },
        },
      },
      "/api/appointments": {
        get: {
          summary: "Get appointments",
          tags: ["Appointments"],
          parameters: [
            {
              name: "status",
              in: "query",
              schema: {
                type: "string",
                enum: ["SCHEDULED", "CONFIRMED", "COMPLETED", "CANCELLED", "NO_SHOW"],
              },
              description: "Filter by appointment status",
            },
            {
              name: "type",
              in: "query",
              schema: {
                type: "string",
                enum: ["IN_PERSON", "TELEMEDICINE"],
              },
              description: "Filter by appointment type",
            },
            {
              name: "from",
              in: "query",
              schema: {
                type: "string",
                format: "date",
              },
              description: "Filter by start date",
            },
            {
              name: "to",
              in: "query",
              schema: {
                type: "string",
                format: "date",
              },
              description: "Filter by end date",
            },
          ],
          responses: {
            "200": {
              description: "List of appointments",
              content: {
                "application/json": {
                  schema: {
                    type: "array",
                    items: {
                      $ref: "#/components/schemas/Appointment",
                    },
                  },
                },
              },
            },
            "401": {
              description: "Unauthorized",
            },
          },
          security: [
            {
              bearerAuth: [],
            },
          ],
        },
        post: {
          summary: "Create appointment",
          tags: ["Appointments"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/AppointmentInput",
                },
              },
            },
          },
          responses: {
            "201": {
              description: "Appointment created",
              content: {
                "application/json": {
                  schema: {
                    $ref: "#/components/schemas/Appointment",
                  },
                },
              },
            },
            "400": {
              description: "Invalid input",
            },
            "401": {
              description: "Unauthorized",
            },
          },
          security: [
            {
              bearerAuth: [],
            },
          ],
        },
      },
      // Additional API endpoints would be documented here
    },
    components: {
      schemas: {
        User: {
          type: "object",
          properties: {
            id: {
              type: "string",
            },
            email: {
              type: "string",
            },
            name: {
              type: "string",
            },
            role: {
              type: "string",
              enum: ["ADMIN", "DOCTOR", "PATIENT"],
            },
          },
        },
        Appointment: {
          type: "object",
          properties: {
            id: {
              type: "string",
            },
            patientId: {
              type: "string",
            },
            doctorId: {
              type: "string",
            },
            date: {
              type: "string",
              format: "date",
            },
            startTime: {
              type: "string",
              format: "date-time",
            },
            endTime: {
              type: "string",
              format: "date-time",
            },
            status: {
              type: "string",
              enum: ["SCHEDULED", "CONFIRMED", "COMPLETED", "CANCELLED", "NO_SHOW"],
            },
            type: {
              type: "string",
              enum: ["IN_PERSON", "TELEMEDICINE"],
            },
            reason: {
              type: "string",
            },
            notes: {
              type: "string",
              nullable: true,
            },
            videoLink: {
              type: "string",
              nullable: true,
            },
          },
        },
        AppointmentInput: {
          type: "object",
          required: ["doctorId", "date", "startTime", "endTime", "type", "reason"],
          properties: {
            doctorId: {
              type: "string",
            },
            date: {
              type: "string",
              format: "date",
            },
            startTime: {
              type: "string",
              format: "date-time",
            },
            endTime: {
              type: "string",
              format: "date-time",
            },
            type: {
              type: "string",
              enum: ["IN_PERSON", "TELEMEDICINE"],
            },
            reason: {
              type: "string",
            },
            notes: {
              type: "string",
            },
          },
        },
      },
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
  })

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8">API Documentation</h1>
      <div className="bg-white rounded-lg shadow">
        <SwaggerUI spec={spec} />
      </div>
    </div>
  )
}

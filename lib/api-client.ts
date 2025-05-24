/**
 * API client for making requests to the backend
 */

// Base URL for API requests
const API_BASE_URL = "/api"

/**
 * Makes a GET request to the API
 * @param endpoint - The API endpoint
 * @param params - Query parameters
 * @returns Promise with the response data
 */
export async function apiGet(endpoint: string, params: Record<string, string> = {}) {
  const queryString = new URLSearchParams(params).toString()
  const url = `${API_BASE_URL}/${endpoint}${queryString ? `?${queryString}` : ""}`

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  })

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`)
  }

  return response.json()
}

/**
 * Makes a POST request to the API
 * @param endpoint - The API endpoint
 * @param data - The data to send
 * @returns Promise with the response data
 */
export async function apiPost(endpoint: string, data: any) {
  const url = `${API_BASE_URL}/${endpoint}`

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`)
  }

  return response.json()
}

/**
 * Makes a PUT request to the API
 * @param endpoint - The API endpoint
 * @param data - The data to send
 * @returns Promise with the response data
 */
export async function apiPut(endpoint: string, data: any) {
  const url = `${API_BASE_URL}/${endpoint}`

  const response = await fetch(url, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`)
  }

  return response.json()
}

/**
 * Makes a DELETE request to the API
 * @param endpoint - The API endpoint
 * @returns Promise with the response data
 */
export async function apiDelete(endpoint: string) {
  const url = `${API_BASE_URL}/${endpoint}`

  const response = await fetch(url, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  })

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`)
  }

  return response.json()
}

/**
 * Uploads a file to the API
 * @param endpoint - The API endpoint
 * @param file - The file to upload
 * @param metadata - Additional metadata
 * @returns Promise with the response data
 */
export async function apiUploadFile(endpoint: string, file: File, metadata: Record<string, any> = {}) {
  const url = `${API_BASE_URL}/${endpoint}`

  const formData = new FormData()
  formData.append("file", file)

  // Add metadata
  Object.entries(metadata).forEach(([key, value]) => {
    formData.append(key, String(value))
  })

  const response = await fetch(url, {
    method: "POST",
    body: formData,
  })

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`)
  }

  return response.json()
}

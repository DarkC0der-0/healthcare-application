import { encryptData, decryptData } from "./encryption"

/**
 * Securely stores data in localStorage with encryption
 * @param key - The storage key
 * @param data - The data to store
 */
export const secureLocalStorage = {
  setItem: (key: string, data: any): void => {
    try {
      // Encrypt the data
      const encryptedData = encryptData(data)

      // Store in localStorage with a prefix to identify secure items
      localStorage.setItem(`secure_${key}`, encryptedData)
    } catch (error) {
      console.error("Error storing encrypted data:", error)
      throw new Error("Failed to securely store data")
    }
  },

  getItem: (key: string): any => {
    try {
      // Get the encrypted data from localStorage
      const encryptedData = localStorage.getItem(`secure_${key}`)

      if (!encryptedData) {
        return null
      }

      // Decrypt the data
      return decryptData(encryptedData)
    } catch (error) {
      console.error("Error retrieving encrypted data:", error)

      // If decryption fails, remove the corrupted data
      localStorage.removeItem(`secure_${key}`)
      return null
    }
  },

  removeItem: (key: string): void => {
    localStorage.removeItem(`secure_${key}`)
  },

  clear: (): void => {
    // Only clear items with our secure prefix
    Object.keys(localStorage)
      .filter((key) => key.startsWith("secure_"))
      .forEach((key) => localStorage.removeItem(key))
  },
}

/**
 * Securely stores data in sessionStorage with encryption
 */
export const secureSessionStorage = {
  setItem: (key: string, data: any): void => {
    try {
      const encryptedData = encryptData(data)
      sessionStorage.setItem(`secure_${key}`, encryptedData)
    } catch (error) {
      console.error("Error storing encrypted data:", error)
      throw new Error("Failed to securely store data")
    }
  },

  getItem: (key: string): any => {
    try {
      const encryptedData = sessionStorage.getItem(`secure_${key}`)

      if (!encryptedData) {
        return null
      }

      return decryptData(encryptedData)
    } catch (error) {
      console.error("Error retrieving encrypted data:", error)
      sessionStorage.removeItem(`secure_${key}`)
      return null
    }
  },

  removeItem: (key: string): void => {
    sessionStorage.removeItem(`secure_${key}`)
  },

  clear: (): void => {
    Object.keys(sessionStorage)
      .filter((key) => key.startsWith("secure_"))
      .forEach((key) => sessionStorage.removeItem(key))
  },
}

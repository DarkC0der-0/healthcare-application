import { createCipheriv, createDecipheriv, randomBytes } from "crypto"

// Get encryption key from environment variable
const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY

if (!ENCRYPTION_KEY) {
  throw new Error("ENCRYPTION_KEY environment variable is required")
}

// Ensure the key is the correct length for AES-256 (32 bytes)
const key = Buffer.from(ENCRYPTION_KEY.padEnd(32).slice(0, 32))

/**
 * Encrypts data using AES-256-GCM
 * @param data - The data to encrypt (string or object)
 * @returns The encrypted data as a string with IV and auth tag
 */
export function encryptData(data: any): string {
  // Convert object to string if necessary
  const dataString = typeof data === "string" ? data : JSON.stringify(data)

  // Generate a random initialization vector
  const iv = randomBytes(16)

  // Create cipher
  const cipher = createCipheriv("aes-256-gcm", key, iv)

  // Encrypt the data
  let encrypted = cipher.update(dataString, "utf8", "hex")
  encrypted += cipher.final("hex")

  // Get the authentication tag
  const authTag = cipher.getAuthTag().toString("hex")

  // Return the IV, encrypted data, and auth tag as a single string
  return `${iv.toString("hex")}:${encrypted}:${authTag}`
}

/**
 * Decrypts data using AES-256-GCM
 * @param encryptedData - The encrypted data string with IV and auth tag
 * @returns The decrypted data (parsed as JSON if possible)
 */
export function decryptData(encryptedData: string): any {
  try {
    // Split the encrypted data into IV, data, and auth tag
    const [ivHex, encrypted, authTagHex] = encryptedData.split(":")

    if (!ivHex || !encrypted || !authTagHex) {
      throw new Error("Invalid encrypted data format")
    }

    // Convert hex strings back to buffers
    const iv = Buffer.from(ivHex, "hex")
    const authTag = Buffer.from(authTagHex, "hex")

    // Create decipher
    const decipher = createDecipheriv("aes-256-gcm", key, iv)
    decipher.setAuthTag(authTag)

    // Decrypt the data
    let decrypted = decipher.update(encrypted, "hex", "utf8")
    decrypted += decipher.final("utf8")

    // Try to parse as JSON if possible
    try {
      return JSON.parse(decrypted)
    } catch (e) {
      // Return as string if not valid JSON
      return decrypted
    }
  } catch (error) {
    console.error("Decryption error:", error)
    throw new Error("Failed to decrypt data")
  }
}

/**
 * Encrypts a file
 * @param fileBuffer - The file buffer to encrypt
 * @returns Object containing the encrypted data and metadata
 */
export async function encryptFile(fileBuffer: Buffer): Promise<{
  encryptedData: string
  metadata: {
    iv: string
    authTag: string
    originalSize: number
  }
}> {
  // Generate a random initialization vector
  const iv = randomBytes(16)

  // Create cipher
  const cipher = createCipheriv("aes-256-gcm", key, iv)

  // Encrypt the file
  const encryptedBuffer = Buffer.concat([cipher.update(fileBuffer), cipher.final()])

  // Get the authentication tag
  const authTag = cipher.getAuthTag()

  return {
    encryptedData: encryptedBuffer.toString("base64"),
    metadata: {
      iv: iv.toString("hex"),
      authTag: authTag.toString("hex"),
      originalSize: fileBuffer.length,
    },
  }
}

/**
 * Decrypts a file
 * @param encryptedData - The encrypted file data
 * @param metadata - The encryption metadata
 * @returns The decrypted file buffer
 */
export function decryptFile(encryptedData: string, metadata: { iv: string; authTag: string }): Buffer {
  // Convert base64 string back to buffer
  const encryptedBuffer = Buffer.from(encryptedData, "base64")

  // Convert hex strings back to buffers
  const iv = Buffer.from(metadata.iv, "hex")
  const authTag = Buffer.from(metadata.authTag, "hex")

  // Create decipher
  const decipher = createDecipheriv("aes-256-gcm", key, iv)
  decipher.setAuthTag(authTag)

  // Decrypt the file
  return Buffer.concat([decipher.update(encryptedBuffer), decipher.final()])
}

/**
 * Generates a secure random token
 * @param length - The length of the token
 * @returns A secure random token
 */
export function generateSecureToken(length = 32): string {
  return randomBytes(length).toString("hex")
}

/**
 * Hashes sensitive data for logging (one-way)
 * @param data - The data to hash
 * @returns A hashed representation of the data
 */
export function hashForLogging(data: string): string {
  const crypto = require("crypto")
  return crypto.createHash("sha256").update(data).digest("hex")
}

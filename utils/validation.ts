/**
 * Validates an email address
 * @param email - The email address to validate
 * @returns True if the email is valid
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Validates a phone number
 * @param phone - The phone number to validate
 * @returns True if the phone number is valid
 */
export function isValidPhone(phone: string): boolean {
  // This is a simple validation for US phone numbers
  // In a real app, you might want to use a library like libphonenumber-js
  const phoneRegex = /^\+?[1-9]\d{1,14}$/
  return phoneRegex.test(phone.replace(/\D/g, ""))
}

/**
 * Validates a password
 * @param password - The password to validate
 * @returns True if the password is valid
 */
export function isValidPassword(password: string): boolean {
  // Password must be at least 8 characters long and contain at least one uppercase letter,
  // one lowercase letter, one number, and one special character
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
  return passwordRegex.test(password)
}

/**
 * Validates a date string
 * @param dateString - The date string to validate
 * @returns True if the date string is valid
 */
export function isValidDate(dateString: string): boolean {
  const date = new Date(dateString)
  return !isNaN(date.getTime())
}

/**
 * Validates a credit card number using the Luhn algorithm
 * @param cardNumber - The credit card number to validate
 * @returns True if the credit card number is valid
 */
export function isValidCreditCard(cardNumber: string): boolean {
  // Remove spaces and dashes
  const sanitizedNumber = cardNumber.replace(/[\s-]/g, "")

  // Check if the number contains only digits
  if (!/^\d+$/.test(sanitizedNumber)) {
    return false
  }

  // Luhn algorithm
  let sum = 0
  let shouldDouble = false

  for (let i = sanitizedNumber.length - 1; i >= 0; i--) {
    let digit = Number.parseInt(sanitizedNumber.charAt(i))

    if (shouldDouble) {
      digit *= 2
      if (digit > 9) {
        digit -= 9
      }
    }

    sum += digit
    shouldDouble = !shouldDouble
  }

  return sum % 10 === 0
}

/**
 * Validates a ZIP code
 * @param zipCode - The ZIP code to validate
 * @returns True if the ZIP code is valid
 */
export function isValidZipCode(zipCode: string): boolean {
  // This is a simple validation for US ZIP codes
  const zipCodeRegex = /^\d{5}(-\d{4})?$/
  return zipCodeRegex.test(zipCode)
}

/**
 * Validates a name (first name or last name)
 * @param name - The name to validate
 * @returns True if the name is valid
 */
export function isValidName(name: string): boolean {
  // Name should contain only letters, spaces, hyphens, and apostrophes
  // and be at least 2 characters long
  const nameRegex = /^[A-Za-z\s\-']{2,}$/
  return nameRegex.test(name)
}

/**
 * Validates an insurance policy number
 * @param policyNumber - The policy number to validate
 * @returns True if the policy number is valid
 */
export function isValidPolicyNumber(policyNumber: string): boolean {
  // This is a simple validation for insurance policy numbers
  // In a real app, you might want to use a more specific validation
  const policyNumberRegex = /^[A-Za-z0-9]{5,20}$/
  return policyNumberRegex.test(policyNumber)
}

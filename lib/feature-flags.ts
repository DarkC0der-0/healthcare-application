type FeatureFlag = {
  name: string
  description: string
  enabled: boolean
  enabledFor?: string[] // User IDs for which this feature is enabled
}

// Define feature flags
const featureFlags: Record<string, FeatureFlag> = {
  TELEMEDICINE: {
    name: "Telemedicine",
    description: "Enable telemedicine video consultations",
    enabled: true,
  },
  AI_DIAGNOSIS: {
    name: "AI Diagnosis",
    description: "Enable AI-assisted diagnosis suggestions",
    enabled: process.env.NODE_ENV === "development",
    enabledFor: ["admin-user-id-1", "doctor-user-id-1"],
  },
  PRESCRIPTION_DELIVERY: {
    name: "Prescription Delivery",
    description: "Enable prescription delivery service",
    enabled: false,
  },
  HEALTH_TRACKING: {
    name: "Health Tracking",
    description: "Enable health metrics tracking",
    enabled: true,
  },
  INSURANCE_VERIFICATION: {
    name: "Insurance Verification",
    description: "Enable automatic insurance verification",
    enabled: process.env.NODE_ENV === "production",
  },
}

export function isFeatureEnabled(featureName: string, userId?: string): boolean {
  const feature = featureFlags[featureName]

  if (!feature) {
    return false
  }

  if (!feature.enabled) {
    return false
  }

  if (feature.enabledFor && userId) {
    return feature.enabledFor.includes(userId)
  }

  return feature.enabled
}

export function getEnabledFeatures(userId?: string): string[] {
  return Object.keys(featureFlags).filter((featureName) => isFeatureEnabled(featureName, userId))
}

export function getAllFeatures(): FeatureFlag[] {
  return Object.values(featureFlags)
}

export default featureFlags

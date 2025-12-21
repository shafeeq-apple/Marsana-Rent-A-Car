import { differenceInDays, isPast, parseISO } from "date-fns"

export type DocumentStatus = "VALID" | "WARNING" | "CRITICAL" | "EXPIRED"

export function getDocumentStatus(expiryDate: Date | string): DocumentStatus {
  const date = typeof expiryDate === "string" ? parseISO(expiryDate) : expiryDate
  const today = new Date()
  
  if (isPast(date)) {
    return "EXPIRED"
  }
  
  const daysUntilExpiry = differenceInDays(date, today)
  
  if (daysUntilExpiry <= 14) {
    return "CRITICAL"
  }
  
  if (daysUntilExpiry <= 30) {
    return "WARNING"
  }
  
  return "VALID"
}

export function getDocumentStatusColor(status: DocumentStatus): string {
  switch (status) {
    case "EXPIRED":
      return "text-red-600 bg-red-100 border-red-200 dark:bg-red-900/20 dark:border-red-900"
    case "CRITICAL":
      return "text-orange-600 bg-orange-100 border-orange-200 dark:bg-orange-900/20 dark:border-orange-900"
    case "WARNING":
      return "text-yellow-600 bg-yellow-100 border-yellow-200 dark:bg-yellow-900/20 dark:border-yellow-900"
    case "VALID":
      return "text-green-600 bg-green-100 border-green-200 dark:bg-green-900/20 dark:border-green-900"
  }
}

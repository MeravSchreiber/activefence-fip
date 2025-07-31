import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date)
}

export function formatDateTime(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date)
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat("en-US").format(num)
}

export function formatPercentage(num: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "percent",
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(num / 100)
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

export function getSentimentColor(sentiment: "positive" | "neutral" | "negative"): string {
  switch (sentiment) {
    case "positive":
      return "text-green-600 bg-green-50"
    case "negative":
      return "text-red-600 bg-red-50"
    default:
      return "text-gray-600 bg-gray-50"
  }
}

export function getUrgencyColor(urgency: "low" | "medium" | "high"): string {
  switch (urgency) {
    case "high":
      return "text-red-600 bg-red-50"
    case "medium":
      return "text-yellow-600 bg-yellow-50"
    default:
      return "text-green-600 bg-green-50"
  }
}

export function getTrendDirection(current: number, previous: number): "up" | "down" | "stable" {
  const threshold = 0.05 // 5% threshold for "stable"
  const change = (current - previous) / previous
  
  if (Math.abs(change) < threshold) return "stable"
  return change > 0 ? "up" : "down"
}
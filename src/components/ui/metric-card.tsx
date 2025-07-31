"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

import { cn, formatNumber } from "../../lib/utils"
import { Card, CardContent } from "./card"

interface MetricCardProps {
  title: string
  value: number | string
  iconName: string
  trend?: {
    value: number
    direction: "up" | "down" | "stable"
  }
  formatValue?: boolean
  className?: string
}

const MetricCard = React.forwardRef<HTMLDivElement, MetricCardProps>(
  ({ title, value, iconName, trend, formatValue = true, className }, ref) => {
    const displayValue = formatValue && typeof value === "number" 
      ? formatNumber(value) 
      : value

    const getIcon = () => {
      switch (iconName) {
        case "users":
          return "👥"
        case "chart":
          return "📊"  
        case "alert":
          return "⚠️"
        case "message":
          return "💬"
        default:
          return "📈"
      }
    }

    const getTrendIcon = () => {
      if (!trend) return null
      
      switch (trend.direction) {
        case "up":
          return <TrendingUp className="h-3 w-3 text-green-600" />
        case "down":
          return <TrendingDown className="h-3 w-3 text-red-600" />
        default:
          return <Minus className="h-3 w-3 text-gray-600" />
      }
    }

    const getTrendColor = () => {
      if (!trend) return "text-gray-600"
      
      switch (trend.direction) {
        case "up":
          return "text-green-600"
        case "down":
          return "text-red-600"
        default:
          return "text-gray-600"
      }
    }

    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        whileHover={{ scale: 1.02 }}
      >
        <Card className={cn("hover:shadow-stripe-lg transition-shadow", className)}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary/10 rounded-lg text-2xl">
                  {getIcon()}
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{title}</p>
                  <motion.p
                    className="text-2xl font-bold"
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                  >
                    {displayValue}
                  </motion.p>
                </div>
              </div>
              
              {trend && (
                <div className="flex items-center space-x-1">
                  {getTrendIcon()}
                  <span className={cn("text-xs font-medium", getTrendColor())}>
                    {Math.abs(trend.value)}%
                  </span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    )
  }
)
MetricCard.displayName = "MetricCard"

export { MetricCard }
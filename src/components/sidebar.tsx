"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
// No need to import icons, using emojis instead
import { cn } from "../lib/utils"
import { Button } from "./ui/button"

const navigation = [
  { name: "Dashboard", href: "/", icon: "📊" },
  { name: "Vendors", href: "/vendors", icon: "👥" },
  { name: "Feedback", href: "/feedback", icon: "💬" },
  { name: "Insights", href: "/insights", icon: "📈" },
  { name: "Patterns", href: "/patterns", icon: "⚠️" },
  { name: "Settings", href: "/settings", icon: "⚙️" },
]

interface SidebarProps {
  className?: string
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname()
  const [isCollapsed, setIsCollapsed] = React.useState(false)

  return (
    <motion.div
      className={cn(
        "flex h-screen flex-col border-r bg-background",
        isCollapsed ? "w-16" : "w-64",
        className
      )}
      animate={{ width: isCollapsed ? 64 : 256 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      {/* Header */}
      <div className="flex h-16 items-center justify-between px-4 border-b">
        <motion.div
          className="flex items-center space-x-2"
          animate={{ opacity: isCollapsed ? 0 : 1 }}
          transition={{ duration: 0.2 }}
        >
          <span className="text-2xl text-primary">🛡️</span>
          {!isCollapsed && (
            <div>
              <h1 className="text-lg font-bold">ActiveFence</h1>
              <p className="text-xs text-muted-foreground">FIP Dashboard</p>
            </div>
          )}
        </motion.div>
        
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="h-8 w-8"
        >
          <span className="text-sm">{isCollapsed ? "☰" : "✕"}</span>
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-2">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link key={item.name} href={item.href}>
              <motion.div
                className={cn(
                  "flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive 
                    ? "bg-primary text-primary-foreground" 
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                )}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="text-lg flex-shrink-0">{item.icon}</span>
                <motion.span
                  animate={{ opacity: isCollapsed ? 0 : 1, width: isCollapsed ? 0 : "auto" }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden whitespace-nowrap"
                >
                  {item.name}
                </motion.span>
              </motion.div>
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="border-t p-4">
        <motion.div
          className="flex items-center space-x-3"
          animate={{ opacity: isCollapsed ? 0 : 1 }}
          transition={{ duration: 0.2 }}
        >
          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-xs font-medium text-primary">AF</span>
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">Regional Team</p>
              <p className="text-xs text-muted-foreground truncate">Team Dashboard</p>
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  )
}
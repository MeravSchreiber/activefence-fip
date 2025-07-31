"use client"

import * as React from "react"
// No need to import icons, using emojis instead
import { Input } from "./ui/input"
import { Button } from "./ui/button"
import { cn } from "../lib/utils"

interface HeaderProps {
  className?: string
}

export function Header({ className }: HeaderProps) {
  return (
    <header className={cn("sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60", className)}>
      <div className="flex h-16 items-center justify-between px-6">
        {/* Search */}
        <div className="flex flex-1 items-center space-x-4 max-w-md">
          <div className="relative w-full">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">🔍</span>
            <Input
              type="search"
              placeholder="Search vendors, projects, feedback..."
              className="pl-10 w-full"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <Button variant="ghost" size="icon" className="relative">
            <span className="text-lg">🔔</span>
            <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-[10px] text-white font-medium">3</span>
            </span>
          </Button>

          {/* Profile */}
          <Button variant="ghost" size="icon">
            <span className="text-lg">👤</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
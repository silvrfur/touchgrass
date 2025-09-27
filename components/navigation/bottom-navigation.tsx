"use client"

import { Home, Calendar, User, Newspaper, Heart } from "lucide-react"
import { cn } from "@/lib/utils"

type Screen = "home" | "events" | "news" | "donations" | "profile"

interface BottomNavigationProps {
  currentScreen: Screen
  onScreenChange: (screen: Screen) => void
}

export function BottomNavigation({ currentScreen, onScreenChange }: BottomNavigationProps) {
  const navItems = [
    { id: "home" as Screen, icon: Home, label: "Home" },
    { id: "events" as Screen, icon: Calendar, label: "Events" },
    { id: "news" as Screen, icon: Newspaper, label: "News & Blog" },
    { id: "donations" as Screen, icon: Heart, label: "Campaigns" },
    { id: "profile" as Screen, icon: User, label: "Profile" },
  ]

  return (
    <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-sm bg-white border-t border-border bottom-nav-height">
      <div className="flex items-center justify-around h-full px-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = currentScreen === item.id

          return (
            <button
              key={item.id}
              onClick={() => onScreenChange(item.id)}
              className={cn(
                "flex flex-col items-center justify-center p-2 rounded-lg transition-colors",
                "min-w-0 flex-1",
                isActive ? "text-accent" : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon className="h-5 w-5 mb-1" />
              <span className="text-xs font-medium truncate">{item.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

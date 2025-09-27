"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

const hobbies = ["All", "Gardening", "Cooking", "Photography", "Running", "Reading", "Painting", "Music", "Hiking"]

export function HobbyFilter() {
  const [selectedHobby, setSelectedHobby] = useState("All")

  return (
    <div className="px-4 py-3 bg-white border-b border-border">
      <div className="flex gap-2 overflow-x-auto scrollbar-hide">
        {hobbies.map((hobby) => (
          <button
            key={hobby}
            onClick={() => setSelectedHobby(hobby)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
              selectedHobby === hobby
                ? "bg-accent text-accent-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80",
            )}
          >
            {hobby}
          </button>
        ))}
      </div>
    </div>
  )
}

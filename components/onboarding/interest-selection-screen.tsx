"use client"

import { useState } from "react"
import { Check, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const hobbies = [
  { id: "gardening", name: "Gardening", icon: "🌱" },
  { id: "cooking", name: "Cooking", icon: "👨‍🍳" },
  { id: "photography", name: "Photography", icon: "📸" },
  { id: "running", name: "Running", icon: "🏃‍♂️" },
  { id: "reading", name: "Reading", icon: "📚" },
  { id: "painting", name: "Painting", icon: "🎨" },
  { id: "music", name: "Music", icon: "🎵" },
  { id: "hiking", name: "Hiking", icon: "🥾" },
  { id: "yoga", name: "Yoga", icon: "🧘‍♀️" },
  { id: "cycling", name: "Cycling", icon: "🚴‍♂️" },
  { id: "dancing", name: "Dancing", icon: "💃" },
  { id: "crafting", name: "Crafting", icon: "✂️" },
]

interface InterestSelectionScreenProps {
  onComplete: () => void
}

export function InterestSelectionScreen({ onComplete }: InterestSelectionScreenProps) {
  const [selectedHobbies, setSelectedHobbies] = useState<string[]>([])

  const toggleHobby = (hobbyId: string) => {
    setSelectedHobbies((prev) => (prev.includes(hobbyId) ? prev.filter((id) => id !== hobbyId) : [...prev, hobbyId]))
  }

  const handleContinue = () => {
    // TODO: Save selected interests to user profile
    console.log("Selected hobbies:", selectedHobbies)
    onComplete()
  }

  return (
    <div className="flex flex-col min-h-screen p-6">
      {/* Header */}
      <div className="text-center mb-8 pt-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">What are you into?</h1>
        <p className="text-muted-foreground">Select your hobbies to find like-minded people nearby</p>
        <p className="text-sm text-muted-foreground mt-2">Choose at least 3 interests</p>
      </div>

      {/* Progress Indicator */}
      <div className="mb-6">
        <div className="flex justify-center gap-2">
          <div className="w-2 h-2 bg-accent rounded-full"></div>
          <div className="w-2 h-2 bg-accent rounded-full"></div>
          <div className="w-8 h-2 bg-accent rounded-full"></div>
        </div>
      </div>

      {/* Hobbies Grid */}
      <div className="flex-1 mb-6">
        <div className="grid grid-cols-2 gap-3">
          {hobbies.map((hobby) => {
            const isSelected = selectedHobbies.includes(hobby.id)

            return (
              <button
                key={hobby.id}
                onClick={() => toggleHobby(hobby.id)}
                className={cn(
                  "flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all",
                  "min-h-[100px] relative",
                  isSelected ? "border-accent bg-accent/10" : "border-border bg-card hover:border-accent/50",
                )}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2 w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-accent-foreground" />
                  </div>
                )}

                <span className="text-2xl mb-2">{hobby.icon}</span>
                <span
                  className={cn("text-sm font-medium text-center", isSelected ? "text-accent" : "text-card-foreground")}
                >
                  {hobby.name}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Continue Button */}
      <div className="space-y-3">
        <Button
          onClick={handleContinue}
          disabled={selectedHobbies.length < 3}
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
          size="lg"
        >
          Continue ({selectedHobbies.length}/3+)
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>

        <p className="text-xs text-center text-muted-foreground">
          You can always change your interests later in settings
        </p>
      </div>
    </div>
  )
}

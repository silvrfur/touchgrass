"use client"

import { ArrowRight, Leaf } from "lucide-react"
import { Button } from "@/components/ui/button"

interface WelcomeScreenProps {
  onNext: () => void
}

export function WelcomeScreen({ onNext }: WelcomeScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center">
      {/* Logo */}
      <div className="mb-8">
        <div className="w-24 h-24 bg-accent rounded-full flex items-center justify-center mb-4 mx-auto">
          <Leaf className="w-12 h-12 text-accent-foreground" />
        </div>
        <h1 className="text-4xl font-bold text-accent mb-2">TouchGrass</h1>
        <p className="text-lg text-muted-foreground">Connect through hobbies</p>
      </div>

      {/* Hero Image */}
      <div className="w-full max-w-xs mb-8">
        <img
          src="/diverse-person-profiles.png"
          alt="People connecting through hobbies"
          className="w-full h-64 object-cover rounded-2xl"
        />
      </div>

      {/* Welcome Text */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-4">Discover Local Communities</h2>
        <p className="text-muted-foreground leading-relaxed">
          Connect with people who share your passions. Find local events, join hobby groups, and build meaningful
          relationships offline.
        </p>
      </div>

      {/* Features */}
      <div className="space-y-4 mb-8 w-full max-w-sm">
        <div className="flex items-center gap-3 text-left">
          <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-accent-foreground font-semibold text-sm">1</span>
          </div>
          <p className="text-sm text-foreground">Find people with shared hobbies nearby</p>
        </div>
        <div className="flex items-center gap-3 text-left">
          <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-accent-foreground font-semibold text-sm">2</span>
          </div>
          <p className="text-sm text-foreground">Join local events and activities</p>
        </div>
        <div className="flex items-center gap-3 text-left">
          <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-accent-foreground font-semibold text-sm">3</span>
          </div>
          <p className="text-sm text-foreground">Build real connections offline</p>
        </div>
      </div>

      {/* Get Started Button */}
      <Button
        onClick={onNext}
        className="w-full max-w-sm bg-accent hover:bg-accent/90 text-accent-foreground"
        size="lg"
      >
        Get Started
        <ArrowRight className="ml-2 h-5 w-5" />
      </Button>
    </div>
  )
}

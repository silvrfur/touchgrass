"use client"

import { useState } from "react"
import { WelcomeScreen } from "./welcome-screen"
import { AuthScreen } from "./auth-screen"
import { InterestSelectionScreen } from "./interest-selection-screen"

type OnboardingStep = "welcome" | "auth" | "interests"

interface OnboardingFlowProps {
  onComplete: () => void
}

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState<OnboardingStep>("welcome")
  const [authMode, setAuthMode] = useState<"login" | "signup">("signup")

  const handleWelcomeNext = () => {
    setCurrentStep("auth")
  }

  const handleAuthSuccess = () => {
    if (authMode === "signup") {
      setCurrentStep("interests")
    } else {
      onComplete()
    }
  }

  const handleInterestsComplete = () => {
    onComplete()
  }

  const renderStep = () => {
    switch (currentStep) {
      case "welcome":
        return <WelcomeScreen onNext={handleWelcomeNext} />
      case "auth":
        return <AuthScreen mode={authMode} onModeChange={setAuthMode} onSuccess={handleAuthSuccess} />
      case "interests":
        return <InterestSelectionScreen onComplete={handleInterestsComplete} />
      default:
        return <WelcomeScreen onNext={handleWelcomeNext} />
    }
  }

  return <div className="min-h-screen bg-background">{renderStep()}</div>
}

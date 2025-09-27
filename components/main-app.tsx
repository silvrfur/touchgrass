"use client"

import { useState } from "react"
import { BottomNavigation } from "./navigation/bottom-navigation"
import { HomeScreen } from "./screens/home-screen"
import { EventsScreen } from "./screens/events-screen"
import { SearchScreen } from "./screens/search-screen"
import { ProfileScreen } from "./screens/profile-screen"
import { MessagesScreen } from "./screens/messages-screen"
import { NewsScreen } from "./screens/news-screen"
import { DonationsScreen } from "./screens/donations-screen"

type Screen = "home" | "events" | "news" | "donations" | "profile" | "search" | "messages"

export function MainApp() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home")

  const renderScreen = () => {
    switch (currentScreen) {
      case "home":
        return <HomeScreen onNavigate={setCurrentScreen} />
      case "events":
        return <EventsScreen />
      case "news":
        return <NewsScreen />
      case "donations":
        return <DonationsScreen />
      case "profile":
        return <ProfileScreen />
      case "search":
        return <SearchScreen />
      case "messages":
        return <MessagesScreen />
      default:
        return <HomeScreen onNavigate={setCurrentScreen} />
    }
  }

  return (
    <div className="flex flex-col h-screen">
      <div className="flex-1 overflow-hidden mobile-safe-area">{renderScreen()}</div>
      <BottomNavigation currentScreen={currentScreen} onScreenChange={setCurrentScreen} />
    </div>
  )
}

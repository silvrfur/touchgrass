"use client"

import { useState } from "react"
import { Search, Filter } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<any[]>([])

  // Mock search results
  const mockResults = [
    {
      type: "user",
      name: "Alex Johnson",
      avatar: "/person-hiking.png",
      hobbies: ["Hiking", "Photography"],
      location: "Seattle, WA",
    },
    {
      type: "event",
      title: "Weekend Hiking Group",
      date: "Sat, Mar 30",
      location: "Mount Rainier",
      hobby: "Hiking",
    },
    {
      type: "hobby",
      name: "Rock Climbing",
      members: 234,
      description: "Indoor and outdoor climbing community",
    },
  ]

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (query.length > 2) {
      setSearchResults(mockResults)
    } else {
      setSearchResults([])
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 bg-white border-b border-border">
        <h1 className="text-2xl font-bold text-foreground mb-4">Search</h1>

        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search hobbies, events, or people..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-10 pr-12"
          />
          <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 transform -translate-y-1/2">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Search Results */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {searchQuery.length === 0 ? (
          <div className="text-center py-12">
            <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">Discover New Connections</h3>
            <p className="text-muted-foreground">Search for hobbies, events, or people to connect with</p>
          </div>
        ) : searchResults.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No results found for "{searchQuery}"</p>
          </div>
        ) : (
          <div className="space-y-4">
            {searchResults.map((result, index) => (
              <div key={index} className="bg-card rounded-lg p-4 border border-border">
                {result.type === "user" && (
                  <div className="flex items-center gap-3">
                    <img
                      src={result.avatar || "/placeholder.svg"}
                      alt={result.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-card-foreground">{result.name}</h3>
                      <p className="text-sm text-muted-foreground">{result.location}</p>
                      <div className="flex gap-1 mt-1">
                        {result.hobbies.map((hobby: string) => (
                          <Badge key={hobby} variant="secondary" className="text-xs">
                            {hobby}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Follow
                    </Button>
                  </div>
                )}

                {result.type === "event" && (
                  <div>
                    <h3 className="font-semibold text-card-foreground">{result.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {result.date} • {result.location}
                    </p>
                    <Badge className="mt-2 bg-accent text-accent-foreground">{result.hobby}</Badge>
                  </div>
                )}

                {result.type === "hobby" && (
                  <div>
                    <h3 className="font-semibold text-card-foreground">{result.name}</h3>
                    <p className="text-sm text-muted-foreground">{result.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">{result.members} members</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

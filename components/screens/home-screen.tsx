"use client"

import { useState, useEffect } from "react"
import { Bell, Plus, Search, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PostCard } from "@/components/feed/post-card"
import { HobbyFilter } from "@/components/feed/hobby-filter"
import { postsAPI, type Post } from "@/lib/api"

// Mock data for posts
const mockPosts = [
  {
    id: "1",
    user: {
      name: "Sarah Chen",
      avatar: "/placeholder-m23u3.png",
      location: "San Francisco, CA",
    },
    content: "Just harvested my first tomatoes of the season! 🍅 Nothing beats the taste of homegrown vegetables.",
    image: "/placeholder-zeof7.png",
    hobby: "Gardening",
    likes: 24,
    comments: 8,
    timestamp: "2h ago",
  },
  {
    id: "2",
    user: {
      name: "Mike Rodriguez",
      avatar: "/man-cooking.png",
      location: "Austin, TX",
    },
    content: "Tried making sourdough bread for the first time. The process is so therapeutic!",
    image: "/sourdough-masterclass.png",
    hobby: "Cooking",
    likes: 31,
    comments: 12,
    timestamp: "4h ago",
  },
  {
    id: "3",
    user: {
      name: "Emma Thompson",
      avatar: "/woman-photography.png",
      location: "Portland, OR",
    },
    content: "Golden hour at the local park. Sometimes the best shots are right in your neighborhood.",
    image: "/golden-hour-park-photography.jpg",
    hobby: "Photography",
    likes: 45,
    comments: 15,
    timestamp: "6h ago",
  },
]

type Screen = "home" | "events" | "search" | "messages" | "profile" | "news" | "coworking" | "donations"

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void
}

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  const [posts, setPosts] = useState<Post[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    try {
      setIsLoading(true)
      const data = await postsAPI.getAll()
      setPosts(data.posts)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load posts")
      // Fallback to mock data
      setPosts(mockPosts)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-white border-b border-border">
        <div className="flex items-center gap-3">
          <Button size="icon" className="bg-accent hover:bg-accent/90">
            <Plus className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-accent">TouchGrass</h1>
            <p className="text-sm text-muted-foreground">Discover local hobbies</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => onNavigate("search")}>
            <Search className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 h-3 w-3 bg-accent rounded-full"></span>
          </Button>
          <Button variant="ghost" size="icon" onClick={() => onNavigate("messages")}>
            <MessageCircle className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Hobby Filter */}
      <HobbyFilter />

      {/* Error Display */}
      {error && (
        <div className="mx-4 mt-2 bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-md text-sm">
          {error}
        </div>
      )}

      {/* Feed */}
      <div className="flex-1 overflow-y-auto px-4 py-2 space-y-4">
        {isLoading ? (
          <div className="text-center py-8 text-muted-foreground">
            Loading posts...
          </div>
        ) : (
          posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))
        )}
      </div>
    </div>
  )
}

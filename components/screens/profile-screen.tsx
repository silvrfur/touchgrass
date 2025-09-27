"use client"

import { Settings, Edit, MapPin, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Mock user data
const mockUser = {
  name: "Alex Johnson",
  avatar: "/diverse-person-profiles.png",
  location: "San Francisco, CA",
  joinDate: "March 2024",
  bio: "Passionate about outdoor activities and connecting with nature. Always looking for new hiking trails and photography spots!",
  hobbies: ["Hiking", "Photography", "Gardening", "Cooking"],
  stats: {
    posts: 24,
    events: 8,
    connections: 156,
  },
}

const mockUserPosts = [
  {
    id: "1",
    image: "/winding-forest-trail.png",
    likes: 32,
    comments: 8,
  },
  {
    id: "2",
    image: "/garden-vegetables.jpg",
    likes: 28,
    comments: 12,
  },
  {
    id: "3",
    image: "/sunset-photography.png",
    likes: 45,
    comments: 15,
  },
]

export function ProfileScreen() {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 bg-white border-b border-border">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-foreground">Profile</h1>
          <Button variant="ghost" size="icon">
            <Settings className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Profile Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Profile Header */}
        <div className="p-6 bg-white">
          <div className="flex items-start gap-4 mb-4">
            <Avatar className="h-20 w-20">
              <AvatarImage src={mockUser.avatar || "/placeholder.svg"} alt={mockUser.name} />
              <AvatarFallback className="text-lg">
                {mockUser.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1">
              <h2 className="text-xl font-bold text-foreground">{mockUser.name}</h2>
              <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                <MapPin className="h-4 w-4" />
                <span>{mockUser.location}</span>
              </div>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>Joined {mockUser.joinDate}</span>
              </div>
            </div>

            <Button variant="outline" size="sm">
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Button>
          </div>

          {/* Bio */}
          <p className="text-sm text-foreground mb-4">{mockUser.bio}</p>

          {/* Hobbies */}
          <div className="flex flex-wrap gap-2 mb-4">
            {mockUser.hobbies.map((hobby) => (
              <Badge key={hobby} className="bg-accent text-accent-foreground">
                {hobby}
              </Badge>
            ))}
          </div>

          {/* Stats */}
          <div className="flex justify-around py-4 border-t border-border">
            <div className="text-center">
              <div className="text-xl font-bold text-foreground">{mockUser.stats.posts}</div>
              <div className="text-sm text-muted-foreground">Posts</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-foreground">{mockUser.stats.events}</div>
              <div className="text-sm text-muted-foreground">Events</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-foreground">{mockUser.stats.connections}</div>
              <div className="text-sm text-muted-foreground">Connections</div>
            </div>
          </div>
        </div>

        {/* Content Tabs */}
        <Tabs defaultValue="posts" className="flex-1">
          <TabsList className="w-full rounded-none border-b border-border bg-white">
            <TabsTrigger value="posts" className="flex-1">
              Posts
            </TabsTrigger>
            <TabsTrigger value="events" className="flex-1">
              Events
            </TabsTrigger>
          </TabsList>

          <TabsContent value="posts" className="p-4">
            <div className="grid grid-cols-3 gap-2">
              {mockUserPosts.map((post) => (
                <div key={post.id} className="relative aspect-square">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt="User post"
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="events" className="p-4">
            <div className="text-center py-8">
              <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No upcoming events</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

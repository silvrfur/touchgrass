"use client"

import { Heart, MessageCircle, Share, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

interface Post {
  id: string
  user: {
    name: string
    avatar: string
    location: string
  }
  content: string
  image: string
  hobby: string
  likes: number
  comments: number
  timestamp: string
}

interface PostCardProps {
  post: Post
}

export function PostCard({ post }: PostCardProps) {
  return (
    <div className="bg-card rounded-lg shadow-sm border border-border overflow-hidden">
      {/* User Info */}
      <div className="flex items-center gap-3 p-4">
        <Avatar className="h-10 w-10">
          <AvatarImage src={post.user.avatar || "/placeholder.svg"} alt={post.user.name} />
          <AvatarFallback>
            {post.user.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-card-foreground">{post.user.name}</h3>
            <Badge variant="secondary" className="text-xs">
              {post.hobby}
            </Badge>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3" />
            <span>{post.user.location}</span>
            <span>•</span>
            <span>{post.timestamp}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 pb-3">
        <p className="text-card-foreground">{post.content}</p>
      </div>

      {/* Image */}
      <div className="relative">
        <img src={post.image || "/placeholder.svg"} alt="Post content" className="w-full h-64 object-cover" />
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground hover:text-accent">
            <Heart className="h-4 w-4" />
            <span className="text-sm">{post.likes}</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground hover:text-accent">
            <MessageCircle className="h-4 w-4" />
            <span className="text-sm">{post.comments}</span>
          </Button>
        </div>
        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-accent">
          <Share className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

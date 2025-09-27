"use client"

import { MessageCircle, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

// Mock conversations data
const mockConversations = [
  {
    id: "1",
    user: {
      name: "Sarah Chen",
      avatar: "/placeholder-m23u3.png",
      status: "online",
    },
    lastMessage: "Thanks for the gardening tips! My tomatoes are growing well.",
    timestamp: "2m ago",
    unread: 2,
  },
  {
    id: "2",
    user: {
      name: "Mike Rodriguez",
      avatar: "/man-cooking.png",
      status: "offline",
    },
    lastMessage: "The sourdough recipe worked perfectly!",
    timestamp: "1h ago",
    unread: 0,
  },
  {
    id: "3",
    user: {
      name: "Emma Thompson",
      avatar: "/woman-photography.png",
      status: "online",
    },
    lastMessage: "Would love to join the photography walk this weekend",
    timestamp: "3h ago",
    unread: 1,
  },
]

export function MessagesScreen() {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 bg-white border-b border-border">
        <h1 className="text-2xl font-bold text-foreground mb-4">Messages</h1>

        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search conversations..." className="pl-10" />
        </div>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto">
        {mockConversations.length === 0 ? (
          <div className="text-center py-12">
            <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No Messages Yet</h3>
            <p className="text-muted-foreground">Start connecting with people who share your hobbies</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {mockConversations.map((conversation) => (
              <div key={conversation.id} className="p-4 hover:bg-muted/50 cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={conversation.user.avatar || "/placeholder.svg"} alt={conversation.user.name} />
                      <AvatarFallback>
                        {conversation.user.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    {conversation.user.status === "online" && (
                      <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-accent rounded-full border-2 border-white"></div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-foreground truncate">{conversation.user.name}</h3>
                      <span className="text-xs text-muted-foreground">{conversation.timestamp}</span>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{conversation.lastMessage}</p>
                  </div>

                  {conversation.unread > 0 && (
                    <Badge className="bg-accent text-accent-foreground min-w-[20px] h-5 text-xs">
                      {conversation.unread}
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

"use client"

import { Clock, BookOpen, TrendingUp, Newspaper, MapPin, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

// Mock news and blog data
const mockArticles = [
  {
    id: "1",
    title: "10 Essential Tips for Starting Your First Garden",
    excerpt: "Learn the fundamentals of gardening from soil preparation to harvesting your first vegetables.",
    author: {
      name: "Sarah Green",
      avatar: "/placeholder.svg?key=author1",
    },
    category: "Gardening",
    readTime: "5 min read",
    publishedAt: "2 days ago",
    image: "/garden-vegetables.jpg",
    trending: true,
    type: "blog", // "news", "local", "blog"
    source: "Community Member",
    verified: false,
  },
  {
    id: "2",
    title: "The Art of Street Photography: Capturing Life in Motion",
    excerpt: "Discover techniques for taking compelling street photos and connecting with your urban environment.",
    author: {
      name: "Mike Chen",
      avatar: "/placeholder.svg?key=author2",
    },
    category: "Photography",
    readTime: "8 min read",
    publishedAt: "1 week ago",
    image: "/sunset-photography.png",
    trending: false,
    type: "news",
    source: "Photography Weekly",
    verified: true,
  },
  {
    id: "3",
    title: "Building Community Through Shared Meals",
    excerpt: "How cooking together can strengthen bonds and create lasting friendships in your neighborhood.",
    author: {
      name: "Emma Rodriguez",
      avatar: "/placeholder.svg?key=author3",
    },
    category: "Cooking",
    readTime: "6 min read",
    publishedAt: "3 days ago",
    image: "/man-cooking.png",
    trending: true,
    type: "blog",
    source: "Community Member",
    verified: false,
  },
  {
    id: "4",
    title: "Mindful Hiking: Connecting with Nature and Yourself",
    excerpt: "Transform your hiking experience into a meditative practice for mental and physical well-being.",
    author: {
      name: "Alex Thompson",
      avatar: "/placeholder.svg?key=author4",
    },
    category: "Hiking",
    readTime: "7 min read",
    publishedAt: "5 days ago",
    image: "/winding-forest-trail.png",
    trending: false,
    type: "news",
    source: "Outdoor Life Magazine",
    verified: true,
  },
  {
    id: "5",
    title: "New Community Garden Opens in Downtown Park",
    excerpt:
      "Local residents can now reserve plots for growing vegetables and flowers in the newly established community garden space.",
    author: {
      name: "Jennifer Walsh",
      avatar: "/placeholder.svg?key=author5",
    },
    category: "Gardening",
    readTime: "3 min read",
    publishedAt: "1 day ago",
    image: "/community-garden-downtown.jpg",
    trending: true,
    type: "local",
    source: "City Herald",
    verified: true,
  },
  {
    id: "6",
    title: "My Journey from Couch Potato to Marathon Runner",
    excerpt: "A personal story about discovering the joy of running and how it transformed my life and perspective.",
    author: {
      name: "David Kim",
      avatar: "/placeholder.svg?key=author6",
    },
    category: "Running",
    readTime: "12 min read",
    publishedAt: "4 days ago",
    image: "/marathon-runner.png",
    trending: false,
    type: "blog",
    source: "Community Member",
    verified: false,
  },
]

const getArticleTypeInfo = (type: string) => {
  switch (type) {
    case "news":
      return {
        icon: Newspaper,
        label: "News Article",
        className: "bg-blue-100 text-blue-800 border-blue-200",
      }
    case "local":
      return {
        icon: MapPin,
        label: "Local News",
        className: "bg-green-100 text-green-800 border-green-200",
      }
    case "blog":
      return {
        icon: User,
        label: "Blog Post",
        className: "bg-purple-100 text-purple-800 border-purple-200",
      }
    default:
      return {
        icon: BookOpen,
        label: "Article",
        className: "bg-gray-100 text-gray-800 border-gray-200",
      }
  }
}

export function NewsScreen() {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 bg-white border-b border-border">
        <div className="mb-4">
          <h1 className="text-2xl font-bold text-foreground">News & Blog</h1>
          <p className="text-sm text-muted-foreground">Community insights and hobby guides</p>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {[
            "All",
            "Trending",
            "News Articles",
            "Local News",
            "Blog Posts",
            "Gardening",
            "Photography",
            "Cooking",
            "Hiking",
          ].map((category) => (
            <Button
              key={category}
              variant={category === "All" ? "default" : "outline"}
              size="sm"
              className="whitespace-nowrap"
            >
              {category === "Trending" && <TrendingUp className="h-3 w-3 mr-1" />}
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Articles List */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
        {mockArticles.map((article) => {
          const typeInfo = getArticleTypeInfo(article.type)
          const TypeIcon = typeInfo.icon

          return (
            <article key={article.id} className="bg-card rounded-lg shadow-sm border border-border overflow-hidden">
              {/* Article Image */}
              <div className="relative h-48">
                <img
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
                {article.trending && (
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-accent text-accent-foreground flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" />
                      Trending
                    </Badge>
                  </div>
                )}
                <div className="absolute top-3 right-3 flex gap-2">
                  <Badge className={`${typeInfo.className} flex items-center gap-1`}>
                    <TypeIcon className="h-3 w-3" />
                    {typeInfo.label}
                  </Badge>
                  <Badge variant="secondary">{article.category}</Badge>
                </div>
              </div>

              {/* Article Content */}
              <div className="p-4">
                <h2 className="font-bold text-lg text-card-foreground mb-2 line-clamp-2">{article.title}</h2>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{article.excerpt}</p>

                {/* Author and Meta */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={article.author.avatar || "/placeholder.svg"} alt={article.author.name} />
                      <AvatarFallback className="text-xs">
                        {article.author.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-1">
                        <p className="text-xs font-medium text-card-foreground">{article.author.name}</p>
                        {article.verified && (
                          <div className="w-3 h-3 bg-blue-500 rounded-full flex items-center justify-center">
                            <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                          </div>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">{article.source}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>{article.readTime}</span>
                        <span>•</span>
                        <span>{article.publishedAt}</span>
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    <BookOpen className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

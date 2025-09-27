"use client"

import { Heart, Target, Users, Share, DollarSign, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

// Mock donation campaigns data
const mockCampaigns = [
  {
    id: "1",
    title: "Community Garden Expansion",
    description: "Help us expand our community garden to provide fresh produce for local families in need.",
    organizer: {
      name: "Green Thumb Society",
      avatar: "/placeholder.svg?key=org1",
    },
    category: "Gardening",
    goalAmount: 5000,
    raisedAmount: 3250,
    contributors: 87,
    daysLeft: 12,
    image: "/community-garden-workshop.png",
    featured: true,
  },
  {
    id: "2",
    title: "Photography Equipment for Youth Program",
    description: "Provide cameras and equipment for underprivileged youth to learn photography skills.",
    organizer: {
      name: "Focus Youth Initiative",
      avatar: "/placeholder.svg?key=org2",
    },
    category: "Photography",
    goalAmount: 2500,
    raisedAmount: 1800,
    contributors: 45,
    daysLeft: 8,
    image: "/urban-photography-walk.png",
    featured: false,
  },
  {
    id: "3",
    title: "Cooking Classes for Seniors",
    description: "Fund cooking classes to help seniors learn healthy meal preparation and socialize.",
    organizer: {
      name: "Silver Spoon Foundation",
      avatar: "/placeholder.svg?key=org3",
    },
    category: "Cooking",
    goalAmount: 3000,
    raisedAmount: 2100,
    contributors: 62,
    daysLeft: 15,
    image: "/italian-pasta-cooking-class.jpg",
    featured: true,
  },
]

export function DonationsScreen() {
  const calculateProgress = (raised: number, goal: number) => {
    return Math.round((raised / goal) * 100)
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 bg-white border-b border-border">
        <div className="mb-4">
          <h1 className="text-2xl font-bold text-foreground">Campaigns</h1>
          <p className="text-sm text-muted-foreground">Support hobby communities in need</p>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {["All", "Featured", "Gardening", "Photography", "Cooking", "Sports"].map((filter) => (
            <Button
              key={filter}
              variant={filter === "All" ? "default" : "outline"}
              size="sm"
              className="whitespace-nowrap"
            >
              {filter === "Featured" && <Heart className="h-3 w-3 mr-1" />}
              {filter}
            </Button>
          ))}
        </div>
      </div>

      {/* Campaigns List */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
        {mockCampaigns.map((campaign) => (
          <div key={campaign.id} className="bg-card rounded-lg shadow-sm border border-border overflow-hidden">
            {/* Campaign Image */}
            <div className="relative h-48">
              <img
                src={campaign.image || "/placeholder.svg"}
                alt={campaign.title}
                className="w-full h-full object-cover"
              />
              {campaign.featured && (
                <div className="absolute top-3 left-3">
                  <Badge className="bg-accent text-accent-foreground flex items-center gap-1">
                    <Heart className="h-3 w-3" />
                    Featured
                  </Badge>
                </div>
              )}
              <div className="absolute top-3 right-3">
                <Badge variant="secondary">{campaign.category}</Badge>
              </div>
            </div>

            {/* Campaign Details */}
            <div className="p-4">
              <h3 className="font-bold text-lg text-card-foreground mb-2">{campaign.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{campaign.description}</p>

              {/* Organizer */}
              <div className="flex items-center gap-2 mb-4">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={campaign.organizer.avatar || "/placeholder.svg"} alt={campaign.organizer.name} />
                  <AvatarFallback className="text-xs">
                    {campaign.organizer.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium text-card-foreground">{campaign.organizer.name}</p>
                  <p className="text-xs text-muted-foreground">Campaign Organizer</p>
                </div>
              </div>

              {/* Progress */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-card-foreground">
                    ${campaign.raisedAmount.toLocaleString()} raised
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {calculateProgress(campaign.raisedAmount, campaign.goalAmount)}%
                  </span>
                </div>
                <Progress value={calculateProgress(campaign.raisedAmount, campaign.goalAmount)} className="h-2 mb-2" />
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Goal: ${campaign.goalAmount.toLocaleString()}</span>
                  <span>{campaign.contributors} contributors</span>
                </div>
              </div>

              {/* Campaign Stats */}
              <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  <span>{campaign.contributors} supporters</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>{campaign.daysLeft} days left</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button className="flex-1 bg-accent hover:bg-accent/90">
                  <DollarSign className="h-4 w-4 mr-2" />
                  Contribute
                </Button>
                <Button variant="outline" size="icon">
                  <Share className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Campaign Button */}
      <div className="p-4 bg-white border-t border-border">
        <Button variant="outline" className="w-full bg-transparent">
          <Target className="h-4 w-4 mr-2" />
          Start Your Own Campaign
        </Button>
      </div>
    </div>
  )
}

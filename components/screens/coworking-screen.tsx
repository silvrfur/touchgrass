"use client"

import { ArrowLeft, MapPin, Clock, Users, Star, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

// Mock co-working spaces data
const mockSpaces = [
  {
    id: "1",
    name: "Green Bean Café",
    type: "Café",
    address: "123 Main St, Downtown",
    distance: "0.3 miles",
    rating: 4.5,
    reviews: 127,
    hours: "Open until 9 PM",
    amenities: ["Free WiFi", "Power Outlets", "Quiet Zone"],
    description: "Cozy café perfect for remote work and casual meetups. Great coffee and peaceful atmosphere.",
    image: "/placeholder.svg?key=cafe1",
    priceRange: "$",
    phone: "(555) 123-4567",
  },
  {
    id: "2",
    name: "Central Park Pavilion",
    type: "Park",
    address: "Central Park, Section B",
    distance: "0.7 miles",
    rating: 4.2,
    reviews: 89,
    hours: "Open 24/7",
    amenities: ["Outdoor Seating", "Covered Area", "Scenic Views"],
    description:
      "Beautiful outdoor space ideal for hobby groups and nature enthusiasts. Perfect for photography meetups.",
    image: "/placeholder.svg?key=park1",
    priceRange: "Free",
    phone: null,
  },
  {
    id: "3",
    name: "Maker Space Hub",
    type: "Co-working",
    address: "456 Innovation Ave",
    distance: "1.2 miles",
    rating: 4.8,
    reviews: 203,
    hours: "Open until 10 PM",
    amenities: ["High-Speed WiFi", "Meeting Rooms", "Workshop Tools"],
    description: "Professional co-working space with dedicated areas for creative projects and collaboration.",
    image: "/placeholder.svg?key=cowork1",
    priceRange: "$$",
    phone: "(555) 987-6543",
  },
  {
    id: "4",
    name: "Community Library",
    type: "Library",
    address: "789 Knowledge Blvd",
    distance: "0.9 miles",
    rating: 4.3,
    reviews: 156,
    hours: "Open until 8 PM",
    amenities: ["Free WiFi", "Study Rooms", "Quiet Environment"],
    description: "Public library with excellent facilities for study groups and quiet work sessions.",
    image: "/placeholder.svg?key=library1",
    priceRange: "Free",
    phone: "(555) 456-7890",
  },
]

export function CoworkingScreen() {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 bg-white border-b border-border">
        <div className="flex items-center gap-3 mb-4">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Co-working Spaces</h1>
            <p className="text-sm text-muted-foreground">Find places to meet and work together</p>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {["All", "Cafés", "Parks", "Co-working", "Libraries"].map((filter) => (
            <Button
              key={filter}
              variant={filter === "All" ? "default" : "outline"}
              size="sm"
              className="whitespace-nowrap"
            >
              {filter}
            </Button>
          ))}
        </div>
      </div>

      {/* Spaces List */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {mockSpaces.map((space) => (
          <div key={space.id} className="bg-card rounded-lg shadow-sm border border-border overflow-hidden">
            {/* Space Image */}
            <div className="relative h-40">
              <img src={space.image || "/placeholder.svg"} alt={space.name} className="w-full h-full object-cover" />
              <div className="absolute top-3 left-3">
                <Badge className="bg-accent text-accent-foreground">{space.type}</Badge>
              </div>
              <div className="absolute top-3 right-3">
                <Badge variant="secondary">{space.priceRange}</Badge>
              </div>
            </div>

            {/* Space Details */}
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-lg text-card-foreground">{space.name}</h3>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{space.rating}</span>
                  <span className="text-xs text-muted-foreground">({space.reviews})</span>
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-3">{space.description}</p>

              {/* Location and Hours */}
              <div className="space-y-2 mb-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{space.address}</span>
                  <span>•</span>
                  <span>{space.distance}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{space.hours}</span>
                </div>
              </div>

              {/* Amenities */}
              <div className="flex flex-wrap gap-1 mb-4">
                {space.amenities.map((amenity) => (
                  <Badge key={amenity} variant="outline" className="text-xs">
                    {amenity}
                  </Badge>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button className="flex-1 bg-accent hover:bg-accent/90">
                  <Users className="h-4 w-4 mr-2" />
                  Join Meetup
                </Button>
                {space.phone && (
                  <Button variant="outline" size="icon">
                    <Phone className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

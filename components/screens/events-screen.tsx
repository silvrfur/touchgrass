"use client"

import { Calendar, MapPin, Users, Clock, Search, Filter, Coffee, TreePine, Building } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Mock events data
const mockEvents = [
  {
    id: "1",
    title: "Community Garden Workshop",
    description: "Learn organic gardening techniques and meet fellow gardeners",
    date: "Sat, Mar 23",
    time: "10:00 AM",
    location: "Central Park Community Garden",
    attendees: 12,
    maxAttendees: 20,
    hobby: "Gardening",
    image: "/community-garden-workshop.png",
  },
  {
    id: "2",
    title: "Photography Walk Downtown",
    description: "Explore urban photography with local photographers",
    date: "Sun, Mar 24",
    time: "2:00 PM",
    location: "Downtown Arts District",
    attendees: 8,
    maxAttendees: 15,
    hobby: "Photography",
    image: "/urban-photography-walk.png",
  },
  {
    id: "3",
    title: "Cooking Class: Italian Pasta",
    description: "Master the art of making fresh pasta from scratch",
    date: "Wed, Mar 27",
    time: "6:30 PM",
    location: "Culinary Arts Studio",
    attendees: 15,
    maxAttendees: 16,
    hobby: "Cooking",
    image: "/italian-pasta-cooking-class.jpg",
  },
]

// Mock co-working spaces data
const mockCoworkingSpaces = [
  {
    id: "1",
    name: "Green Bean Cafe",
    type: "Cafe",
    location: "Downtown District",
    address: "123 Main St",
    description: "Cozy cafe with free WiFi, perfect for creative meetups",
    amenities: ["WiFi", "Coffee", "Quiet Space"],
    bookingAvailable: true,
    image: "/cozy-cafe-workspace.png",
  },
  {
    id: "2",
    name: "Central Park Pavilion",
    type: "Park",
    location: "Central Park",
    address: "Central Park East",
    description: "Outdoor pavilion ideal for photography and art groups",
    amenities: ["Natural Light", "Open Space", "Tables"],
    bookingAvailable: true,
    image: "/park-pavilion-meetup.png",
  },
  {
    id: "3",
    name: "Community Hub",
    type: "Co-working Space",
    location: "Arts District",
    address: "456 Creative Ave",
    description: "Modern co-working space with meeting rooms",
    amenities: ["Meeting Rooms", "Projector", "Kitchen"],
    bookingAvailable: false,
    image: "/modern-coworking-space.png",
  },
]

export function EventsScreen() {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 bg-white border-b border-border">
        <h1 className="text-2xl font-bold text-foreground">Events & Spaces</h1>
        <p className="text-sm text-muted-foreground">Discover events and meetup spaces</p>
      </div>

      {/* Tabs for Events and Co-working Spaces */}
      <Tabs defaultValue="events" className="flex-1 flex flex-col">
        <TabsList className="grid w-full grid-cols-2 mx-4 mt-4">
          <TabsTrigger value="events">Events</TabsTrigger>
          <TabsTrigger value="spaces">Co-working Spaces</TabsTrigger>
        </TabsList>

        <TabsContent value="events" className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {mockEvents.map((event) => (
            <div key={event.id} className="bg-card rounded-lg shadow-sm border border-border overflow-hidden">
              {/* Event Image */}
              <div className="relative h-48">
                <img src={event.image || "/placeholder.svg"} alt={event.title} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3">
                  <Badge className="bg-accent text-accent-foreground">{event.hobby}</Badge>
                </div>
              </div>

              {/* Event Details */}
              <div className="p-4">
                <h3 className="font-semibold text-lg text-card-foreground mb-2">{event.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{event.description}</p>

                {/* Event Info */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{event.date}</span>
                    <Clock className="h-4 w-4 ml-2" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>
                      {event.attendees}/{event.maxAttendees} attending
                    </span>
                  </div>
                </div>

                {/* Register Button */}
                <Button
                  className="w-full bg-accent hover:bg-accent/90"
                  disabled={event.attendees >= event.maxAttendees}
                >
                  {event.attendees >= event.maxAttendees ? "Event Full" : "Register"}
                </Button>
              </div>
            </div>
          ))}
        </TabsContent>

        {/* Co-working Spaces Tab Content */}
        <TabsContent value="spaces" className="flex-1 flex flex-col">
          {/* Search and Filter */}
          <div className="px-4 py-3 space-y-3">
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search co-working spaces..." className="pl-10" />
              </div>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex gap-2 overflow-x-auto scrollbar-hide">
              <Button variant="outline" size="sm" className="flex items-center gap-2 whitespace-nowrap bg-transparent">
                <Coffee className="h-4 w-4" />
                Cafes
              </Button>
              <Button variant="outline" size="sm" className="flex items-center gap-2 whitespace-nowrap bg-transparent">
                <TreePine className="h-4 w-4" />
                Parks
              </Button>
              <Button variant="outline" size="sm" className="flex items-center gap-2 whitespace-nowrap bg-transparent">
                <Building className="h-4 w-4" />
                Co-working
              </Button>
            </div>
          </div>

          {/* Co-working Spaces List */}
          <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-4">
            {mockCoworkingSpaces.map((space) => (
              <div key={space.id} className="bg-card rounded-lg shadow-sm border border-border overflow-hidden">
                <div className="relative h-40">
                  <img
                    src={space.image || "/placeholder.svg"}
                    alt={space.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge variant="secondary">{space.type}</Badge>
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="font-semibold text-lg text-card-foreground mb-1">{space.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <MapPin className="h-4 w-4" />
                    <span>{space.address}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{space.description}</p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {space.amenities.map((amenity) => (
                      <Badge key={amenity} variant="outline" className="text-xs">
                        {amenity}
                      </Badge>
                    ))}
                  </div>

                  <Button className="w-full bg-accent hover:bg-accent/90" disabled={!space.bookingAvailable}>
                    {space.bookingAvailable ? "Book Space" : "Contact for Availability"}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

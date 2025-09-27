import { NextRequest, NextResponse } from 'next/server'

// Mock user data (we'll replace with database later)
const mockUsers = [
  {
    id: "1",
    name: "Sarah Chen",
    email: "sarah@example.com",
    avatar: "/placeholder-m23u3.png",
    location: "San Francisco, CA",
    interests: ["Gardening", "Photography", "Cooking"],
    createdAt: "2024-01-15T10:30:00Z"
  },
  {
    id: "2",
    name: "Mike Rodriguez",
    email: "mike@example.com",
    avatar: "/man-cooking.png",
    location: "Austin, TX",
    interests: ["Cooking", "Hiking", "Music"],
    createdAt: "2024-01-20T14:15:00Z"
  },
]

// GET /api/users - Fetch all users (for search/discovery)
export async function GET(request: NextRequest) {
  try {
    // Get query parameters
    const { searchParams } = new URL(request.url)
    const interest = searchParams.get('interest')
    const location = searchParams.get('location')
    const limit = searchParams.get('limit')

    // Filter users
    let filteredUsers = mockUsers

    if (interest) {
      filteredUsers = filteredUsers.filter(user => 
        user.interests.some(userInterest => 
          userInterest.toLowerCase().includes(interest.toLowerCase())
        )
      )
    }

    if (location) {
      filteredUsers = filteredUsers.filter(user => 
        user.location.toLowerCase().includes(location.toLowerCase())
      )
    }

    // Apply limit
    if (limit) {
      const limitNum = parseInt(limit)
      if (!isNaN(limitNum)) {
        filteredUsers = filteredUsers.slice(0, limitNum)
      }
    }

    // Remove sensitive data (email) from response
    const publicUsers = filteredUsers.map(({ email, ...user }) => user)

    return NextResponse.json(
      { 
        users: publicUsers,
        total: publicUsers.length
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Get users error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST /api/users - Create a new user (alternative to auth/register)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, interests, location } = body

    // Validate input
    if (!name || !email) {
      return NextResponse.json(
        { error: 'Name and email are required' },
        { status: 400 }
      )
    }

    // Check if user already exists
    const existingUser = mockUsers.find(user => user.email === email)
    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 409 }
      )
    }

    // TODO: Hash password and save to database

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      avatar: "/placeholder-user.jpg",
      location: location || "Unknown",
      interests: interests || [],
      createdAt: new Date().toISOString()
    }

    return NextResponse.json(
      { 
        message: 'User created successfully',
        user: newUser
      },
      { status: 201 }
    )

  } catch (error) {
    console.error('Create user error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

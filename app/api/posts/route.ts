import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// Helper function to format timestamps
function formatTimestamp(date: Date): string {
  const now = new Date()
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)
  
  if (diffInSeconds < 60) return 'now'
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`
  return `${Math.floor(diffInSeconds / 86400)}d ago`
}

// Mock data (we'll replace with database later)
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
]

// GET /api/posts - Fetch all posts
export async function GET(request: NextRequest) {
  try {
    // Get query parameters
    const { searchParams } = new URL(request.url)
    const hobby = searchParams.get('hobby')
    const limit = searchParams.get('limit')

    // Build where clause for filtering
    const whereClause: any = {}
    if (hobby) {
      whereClause.hobby = hobby
    }

    // Build query options
    const queryOptions: any = {
      include: {
        user: {
          select: {
            id: true,
            name: true,
            avatar: true,
            location: true
          }
        },
        _count: {
          select: {
            likes: true,
            comments: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    }

    // Apply limit if specified
    if (limit) {
      const limitNum = parseInt(limit)
      if (!isNaN(limitNum)) {
        queryOptions.take = limitNum
      }
    }

    // Fetch posts from database
    const posts = await prisma.post.findMany({
      where: whereClause,
      ...queryOptions
    })

    // Transform posts to match frontend format
    const transformedPosts = posts.map(post => ({
      id: post.id,
      user: {
        name: post.user.name,
        avatar: post.user.avatar || '/placeholder-user.jpg',
        location: post.user.location || 'Unknown'
      },
      content: post.content,
      image: post.image,
      hobby: post.hobby,
      likes: post._count.likes,
      comments: post._count.comments,
      timestamp: formatTimestamp(post.createdAt)
    }))

    return NextResponse.json(
      { 
        posts: transformedPosts,
        total: transformedPosts.length
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Get posts error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST /api/posts - Create a new post
export async function POST(request: NextRequest) {
  try {
    // 1. Get the request body
    const body = await request.json()
    const { content, hobby, image } = body

    // 2. Validate input
    if (!content || !hobby) {
      return NextResponse.json(
        { error: 'Content and hobby are required' },
        { status: 400 }
      )
    }

    // TODO: 3. Verify user authentication (JWT token)
    // For now, we'll use a default user ID
    const defaultUserId = 'temp-user-id'

    // 4. Save post to database
    const newPost = await prisma.post.create({
      data: {
        content,
        hobby,
        image: image || null,
        userId: defaultUserId, // This should come from JWT token
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            avatar: true,
            location: true
          }
        },
        _count: {
          select: {
            likes: true,
            comments: true
          }
        }
      }
    })

    // 5. Transform and return success
    const transformedPost = {
      id: newPost.id,
      user: {
        name: newPost.user.name,
        avatar: newPost.user.avatar || '/placeholder-user.jpg',
        location: newPost.user.location || 'Unknown'
      },
      content: newPost.content,
      image: newPost.image,
      hobby: newPost.hobby,
      likes: newPost._count.likes,
      comments: newPost._count.comments,
      timestamp: formatTimestamp(newPost.createdAt)
    }

    return NextResponse.json(
      { 
        message: 'Post created successfully',
        post: transformedPost
      },
      { status: 201 }
    )

  } catch (error) {
    console.error('Create post error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

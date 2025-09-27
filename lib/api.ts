// API utility functions for TouchGrass app

const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://your-domain.com/api' 
  : '/api'

// Generic API call function
async function apiCall<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`
  
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.error || `HTTP ${response.status}`)
  }

  return response.json()
}

// Auth API functions
export const authAPI = {
  login: (email: string, password: string) =>
    apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  register: (email: string, password: string, name: string) =>
    apiCall('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, name }),
    }),
}

// Posts API functions
export const postsAPI = {
  getAll: (hobby?: string, limit?: number) => {
    const params = new URLSearchParams()
    if (hobby) params.append('hobby', hobby)
    if (limit) params.append('limit', limit.toString())
    
    const query = params.toString()
    return apiCall(`/posts${query ? `?${query}` : ''}`)
  },

  create: (content: string, hobby: string, image?: string) =>
    apiCall('/posts', {
      method: 'POST',
      body: JSON.stringify({ content, hobby, image }),
    }),
}

// Users API functions
export const usersAPI = {
  getAll: (interest?: string, location?: string, limit?: number) => {
    const params = new URLSearchParams()
    if (interest) params.append('interest', interest)
    if (location) params.append('location', location)
    if (limit) params.append('limit', limit.toString())
    
    const query = params.toString()
    return apiCall(`/users${query ? `?${query}` : ''}`)
  },

  create: (name: string, email: string, interests?: string[], location?: string) =>
    apiCall('/users', {
      method: 'POST',
      body: JSON.stringify({ name, email, interests, location }),
    }),
}

// Export types for TypeScript
export interface User {
  id: string
  name: string
  email: string
  avatar: string
  location: string
  interests: string[]
  createdAt: string
}

export interface Post {
  id: string
  user: {
    name: string
    avatar: string
    location: string
  }
  content: string
  image?: string
  hobby: string
  likes: number
  comments: number
  timestamp: string
}

export interface AuthResponse {
  message: string
  user: User
  token?: string
}

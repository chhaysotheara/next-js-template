/**
 * API Service Layer
 * Centralized API calls using fetch with error handling
 */

const API_BASE_URL = 'https://jsonplaceholder.typicode.com'

export interface Post {
  id: number
  title: string
  body: string
  userId: number
}

export interface ApiError {
  message: string
  status?: number
}

/**
 * Generic fetch wrapper with error handling
 */
async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    })

    if (!response.ok) {
      throw {
        message: `API Error: ${response.statusText}`,
        status: response.status,
      } as ApiError
    }

    return response.json()
  } catch (error) {
    if (error instanceof Error) {
      throw {
        message: error.message,
        status: 0,
      } as ApiError
    }
    throw error
  }
}

/**
 * Fetch all posts
 */
export async function getPosts(): Promise<Post[]> {
  return fetchApi<Post[]>('/posts')
}

/**
 * Fetch a single post by ID
 */
export async function getPostById(id: number): Promise<Post> {
  return fetchApi<Post>(`/posts/${id}`)
}

/**
 * Create a new post
 */
export async function createPost(post: Omit<Post, 'id'>): Promise<Post> {
  return fetchApi<Post>('/posts', {
    method: 'POST',
    body: JSON.stringify(post),
  })
}

/**
 * Update an existing post
 */
export async function updatePost(id: number, post: Partial<Post>): Promise<Post> {
  return fetchApi<Post>(`/posts/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(post),
  })
}

/**
 * Delete a post
 */
export async function deletePost(id: number): Promise<void> {
  return fetchApi<void>(`/posts/${id}`, {
    method: 'DELETE',
  })
}

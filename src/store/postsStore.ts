/**
 * Posts Store - Example of API Integration with Zustand
 * Demonstrates loading states, error handling, and optimistic updates
 */

import { create } from 'zustand'
import { Post, ApiError, getPosts, createPost, deletePost } from '@/lib/api'

interface PostsState {
  // Data
  posts: Post[]
  selectedPost: Post | null

  // UI State
  isLoading: boolean
  error: ApiError | null

  // Actions
  fetchPosts: () => Promise<void>
  addPost: (post: Omit<Post, 'id'>) => Promise<void>
  removePost: (id: number) => Promise<void>
  selectPost: (post: Post | null) => void
  clearError: () => void
}

export const usePostsStore = create<PostsState>((set, get) => ({
  // Initial State
  posts: [],
  selectedPost: null,
  isLoading: false,
  error: null,

  // Fetch all posts
  fetchPosts: async () => {
    set({ isLoading: true, error: null })

    try {
      const posts = await getPosts()
      // Simulate network delay for demo purposes
      await new Promise((resolve) => setTimeout(resolve, 500))
      set({ posts, isLoading: false })
    } catch (error) {
      set({ error: error as ApiError, isLoading: false })
    }
  },

  // Add a new post with optimistic update
  addPost: async (newPost) => {
    const optimisticPost: Post = {
      ...newPost,
      id: Date.now(), // Temporary ID
    }

    // Optimistic update: Add immediately to UI
    set((state) => ({
      posts: [optimisticPost, ...state.posts],
    }))

    try {
      const createdPost = await createPost(newPost)
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 300))

      // Replace optimistic post with real one from server
      set((state) => ({
        posts: state.posts.map((p) => (p.id === optimisticPost.id ? createdPost : p)),
      }))
    } catch (error) {
      // Rollback on error
      set((state) => ({
        posts: state.posts.filter((p) => p.id !== optimisticPost.id),
        error: error as ApiError,
      }))
    }
  },

  // Remove a post with optimistic update
  removePost: async (id) => {
    const previousPosts = get().posts

    // Optimistic update: Remove immediately from UI
    set((state) => ({
      posts: state.posts.filter((p) => p.id !== id),
    }))

    try {
      await deletePost(id)
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 300))
    } catch (error) {
      // Rollback on error
      set({ posts: previousPosts, error: error as ApiError })
    }
  },

  // Select a post for viewing
  selectPost: (post) => {
    set({ selectedPost: post })
  },

  // Clear error state
  clearError: () => {
    set({ error: null })
  },
}))

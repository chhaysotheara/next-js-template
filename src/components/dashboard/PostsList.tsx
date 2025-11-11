'use client'

import { useEffect, useState } from 'react'
import { usePostsStore } from '@/store/postsStore'

export function PostsList() {
  const { posts, isLoading, error, fetchPosts, removePost, selectPost, clearError } =
    usePostsStore()

  const [newPostTitle, setNewPostTitle] = useState('')
  const [newPostBody, setNewPostBody] = useState('')
  const { addPost } = usePostsStore()

  useEffect(() => {
    // Fetch posts on component mount
    fetchPosts()
  }, [fetchPosts])

  const handleAddPost = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newPostTitle.trim() || !newPostBody.trim()) return

    await addPost({
      title: newPostTitle,
      body: newPostBody,
      userId: 1,
    })

    // Clear form
    setNewPostTitle('')
    setNewPostBody('')
  }

  return (
    <div className="flex w-full max-w-4xl flex-col space-y-4 rounded-lg border border-gray-200 bg-white p-6 shadow-xl dark:border-gray-700 dark:bg-gray-800">
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
        Posts API Demo (Zustand + JSONPlaceholder)
      </h3>

      {/* Error Message */}
      {error && (
        <div className="flex items-center justify-between rounded bg-red-100 p-3 text-sm text-red-700 dark:bg-red-900/30 dark:text-red-400">
          <span>Error: {error.message}</span>
          <button onClick={clearError} className="font-medium underline hover:no-underline">
            Dismiss
          </button>
        </div>
      )}

      {/* Add Post Form */}
      <form onSubmit={handleAddPost} className="space-y-2">
        <input
          type="text"
          placeholder="Post title..."
          value={newPostTitle}
          onChange={(e) => setNewPostTitle(e.target.value)}
          className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white"
        />
        <textarea
          placeholder="Post body..."
          value={newPostBody}
          onChange={(e) => setNewPostBody(e.target.value)}
          rows={2}
          className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white"
        />
        <button
          type="submit"
          className="w-full rounded bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:opacity-50"
          disabled={isLoading}
        >
          Add Post (Optimistic Update)
        </button>
      </form>

      {/* Loading State */}
      {isLoading && posts.length === 0 && (
        <div className="py-8 text-center text-gray-500 dark:text-gray-400">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-indigo-600"></div>
          <p className="mt-2">Loading posts...</p>
        </div>
      )}

      {/* Posts List */}
      {!isLoading && posts.length === 0 ? (
        <p className="py-4 text-center text-gray-500 dark:text-gray-400">
          No posts yet. Add one above!
        </p>
      ) : (
        <div className="max-h-96 space-y-2 overflow-y-auto">
          {posts.slice(0, 5).map((post) => (
            <div
              key={post.id}
              className="flex items-start justify-between rounded border border-gray-200 bg-gray-50 p-3 transition hover:border-indigo-400 dark:border-gray-700 dark:bg-gray-700/50"
            >
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 dark:text-white">{post.title}</h4>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  {post.body.substring(0, 80)}...
                </p>
              </div>
              <div className="ml-4 flex gap-2">
                <button
                  onClick={() => selectPost(post)}
                  className="text-sm text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  View
                </button>
                <button
                  onClick={() => removePost(post.id)}
                  className="text-sm text-red-600 hover:underline dark:text-red-400"
                  disabled={isLoading}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
          {posts.length > 5 && (
            <p className="pt-2 text-center text-sm text-gray-500 dark:text-gray-400">
              Showing 5 of {posts.length} posts
            </p>
          )}
        </div>
      )}
    </div>
  )
}

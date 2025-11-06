"use client"

import { useState, useCallback } from "react"
import { apiClient } from "@/lib/api-client"

interface UseApiOptions {
  onSuccess?: (data: unknown) => void
  onError?: (error: Error) => void
}

export function useApi<T>(options?: UseApiOptions) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)
  const [data, setData] = useState<T | null>(null)

  const execute = useCallback(
    async (method: "get" | "post" | "put" | "delete", endpoint: string, body?: unknown, requiresAuth = true) => {
      setIsLoading(true)
      setError(null)

      try {
        let response
        if (method === "get") {
          response = await apiClient.get<T>(endpoint, requiresAuth)
        } else if (method === "post") {
          response = await apiClient.post<T>(endpoint, body, requiresAuth)
        } else if (method === "put") {
          response = await apiClient.put<T>(endpoint, body, requiresAuth)
        } else if (method === "delete") {
          response = await apiClient.delete<T>(endpoint, requiresAuth)
        }

        setData(response)
        options?.onSuccess?.(response)
        return response
      } catch (err) {
        const error = err instanceof Error ? err : new Error("Unknown error")
        setError(error)
        options?.onError?.(error)
        throw error
      } finally {
        setIsLoading(false)
      }
    },
    [options],
  )

  return { execute, isLoading, error, data }
}

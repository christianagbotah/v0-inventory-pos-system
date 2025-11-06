const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"

export interface AuthResponse {
  success: boolean
  message: string
  data?: {
    token: string
    user: {
      id: number
      name: string
      email: string
      role: string
    }
  }
}

export interface ApiError {
  success: boolean
  message: string
}

class ApiClient {
  private getAuthToken(): string | null {
    if (typeof window === "undefined") return null
    return localStorage.getItem("auth_token")
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    const data = await response.json()

    if (!response.ok) {
      if (response.status === 401) {
        // Token expired, clear and redirect
        localStorage.removeItem("auth_token")
        window.location.href = "/login"
      }
      throw new Error(data.message || "API request failed")
    }

    return data
  }

  async post<T>(endpoint: string, body: unknown, requiresAuth = true): Promise<T> {
    const headers: HeadersInit = {
      "Content-Type": "application/json",
    }

    if (requiresAuth) {
      const token = this.getAuthToken()
      if (token) {
        headers["Authorization"] = `Bearer ${token}`
      }
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
    })

    return this.handleResponse<T>(response)
  }

  async get<T>(endpoint: string, requiresAuth = true): Promise<T> {
    const headers: HeadersInit = {}

    if (requiresAuth) {
      const token = this.getAuthToken()
      if (token) {
        headers["Authorization"] = `Bearer ${token}`
      }
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: "GET",
      headers,
    })

    return this.handleResponse<T>(response)
  }

  async put<T>(endpoint: string, body: unknown, requiresAuth = true): Promise<T> {
    const headers: HeadersInit = {
      "Content-Type": "application/json",
    }

    if (requiresAuth) {
      const token = this.getAuthToken()
      if (token) {
        headers["Authorization"] = `Bearer ${token}`
      }
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: "PUT",
      headers,
      body: JSON.stringify(body),
    })

    return this.handleResponse<T>(response)
  }

  async delete<T>(endpoint: string, requiresAuth = true): Promise<T> {
    const headers: HeadersInit = {}

    if (requiresAuth) {
      const token = this.getAuthToken()
      if (token) {
        headers["Authorization"] = `Bearer ${token}`
      }
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: "DELETE",
      headers,
    })

    return this.handleResponse<T>(response)
  }
}

export const apiClient = new ApiClient()

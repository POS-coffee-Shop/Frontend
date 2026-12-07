const API_BASE = import.meta.env.VITE_API_BASE_URL

export interface LoginPayload {
  email: string
  password: string
  rememberMe?: boolean
}

export interface RegisterPayload {
  name: string
  email: string
  password: string
  password_confirmation?: string
}

async function postJson<T>(endpoint: string, body: unknown): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    // Include this if your backend uses session/HttpOnly cookies:
    // credentials: 'include',
    body: JSON.stringify(body),
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data.message || 'Request failed. Please try again.')
  }
  return data as T
}

export const loginApi = (payload: LoginPayload) =>
  postJson<{ token?: string; user?: unknown }>('/login', payload)

export const registerApi = (payload: RegisterPayload) =>
  postJson<{ token?: string; user?: unknown }>('/register', payload)
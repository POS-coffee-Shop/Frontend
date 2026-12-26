const API_BASE = import.meta.env.VITE_API_BASE_URL

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  name: string
  email: string
  password: string
  password_confirmation: string
}

export interface AuthResponse {
  message: string
  user: unknown
  access_token: string
  token_type: 'Bearer'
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
  postJson<AuthResponse>('/login', payload)

export const registerApi = (payload: RegisterPayload) =>
  postJson<AuthResponse>('/register', payload)

export async function logoutApi(token: string): Promise<void> {
  const res = await fetch(`${API_BASE}/logout`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${token}`,
    },
  })

  if (!res.ok) {
    const data = await res.json()
    throw new Error(data.message || 'Logout failed. Please try again.')
  }
}
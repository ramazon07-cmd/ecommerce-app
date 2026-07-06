const BASE = '/api'

function getToken() {
  return localStorage.getItem('access_token')
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken()
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...((options.headers as Record<string, string>) || {}),
  }
  const res = await fetch(`${BASE}${path}`, { ...options, headers })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw { status: res.status, data: err }
  }
  if (res.status === 204) return {} as T
  return res.json()
}

export const api = {
  // Auth
  register: (data: object) => request('/auth/register/', { method: 'POST', body: JSON.stringify(data) }),
  login: (data: object) => request<{ access: string; refresh: string }>('/auth/login/', { method: 'POST', body: JSON.stringify(data) }),
  refreshToken: (refresh: string) => request<{ access: string }>('/auth/token/refresh/', { method: 'POST', body: JSON.stringify({ refresh }) }),
  getProfile: () => request('/auth/profile/'),
  updateProfile: (data: object) => request('/auth/profile/', { method: 'PATCH', body: JSON.stringify(data) }),

  // Categories
  getCategories: () => request<{ results: Category[] }>('/categories/?page_size=100'),

  // Products
  getProducts: (params?: Record<string, string>) => {
    const q = params ? '?' + new URLSearchParams(params).toString() : ''
    return request<PaginatedResponse<Product>>(`/products/${q}`)
  },
  getProduct: (slug: string) => request<Product>(`/products/${slug}/`),
  getProductReviews: (slug: string) => request<Review[]>(`/products/${slug}/reviews/`),

  // Orders
  getOrders: () => request<PaginatedResponse<Order>>('/orders/'),
  createOrder: (data: object) => request<Order>('/orders/', { method: 'POST', body: JSON.stringify(data) }),
}

export interface Category {
  id: number
  name: string
  slug: string
  description: string
  image: string | null
}

export interface Product {
  id: number
  category: number
  category_name: string
  name: string
  slug: string
  description: string
  price: string
  original_price: string | null
  image: string | null
  stock: number
  rating: string
  reviews_count: number
  is_featured: boolean
  discount_percent: number
  created_at: string
}

export interface Order {
  id: number
  status: string
  total_price: string
  shipping_address: string
  items: OrderItem[]
  created_at: string
}

export interface OrderItem {
  id: number
  product: number
  product_name: string
  quantity: number
  price: string
  subtotal: string
}

export interface Review {
  id: number
  user: number
  user_name: string
  rating: number
  comment: string
  created_at: string
}

export interface PaginatedResponse<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

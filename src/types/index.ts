// Global TypeScript types for Norex Global Limited

export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
}

export interface Division {
  id: string
  name: string
  slug: string
  tagline: string
  description: string
  image: string
  color: string
  accentColor: string
  icon: string
  features: string[]
  href: string
}

export interface TestimonialType {
  id: string
  name: string
  role: string
  avatar: string
  content: string
  rating: number
  division: string
}

export interface GalleryImage {
  id: string
  src: string
  alt: string
  category: string
  width: number
  height: number
}

export interface StatItem {
  value: number
  suffix: string
  label: string
  description: string
}

export interface WhyChooseItem {
  icon: string
  title: string
  description: string
}

export interface TimelineItem {
  year: string
  title: string
  description: string
}

export interface ContactInfo {
  address: string
  phone: string[]
  email: string
  emails?: string[]
  googleBusinessUrl?: string
  hours: {
    weekdays: string
    weekends: string
  }
}

export interface TeamMember {
  id: string
  name: string
  position: string
  image: string
  phone?: string
}

// Product types
export interface ProductCategory {
  id: string
  name: string
  slug: string
  image: string
  division: 'SUPERMARKET' | 'KITCHEN' | 'LIFESTYLE'
  productCount?: number
}

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  shortDesc?: string
  price: number
  comparePrice?: number
  images: string[]
  categoryId: string
  category?: ProductCategory
  isFeatured: boolean
  isActive: boolean
  tags: string[]
  brand?: string
  stock?: number
  rating?: number
  reviewCount?: number
}

// Cart types
export interface CartItem {
  productId: string
  name: string
  price: number
  image: string
  quantity: number
  stock: number
  slug: string
}

export interface CartState {
  items: CartItem[]
  couponCode: string | null
  discount: number
}

// Order types
export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'PROCESSING'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED'

export type PaymentMethod =
  | 'PAYSTACK'
  | 'FLUTTERWAVE'
  | 'BANK_TRANSFER'
  | 'PAY_ON_DELIVERY'

export type PaymentStatus = 'PENDING' | 'VERIFIED' | 'FAILED' | 'REJECTED'

export interface Order {
  id: string
  orderNumber: string
  status: OrderStatus
  items: OrderItem[]
  subtotal: number
  deliveryFee: number
  discount: number
  total: number
  payment?: {
    method: PaymentMethod
    status: PaymentStatus
    reference?: string
  }
  createdAt: string
  updatedAt: string
}

export interface OrderItem {
  id: string
  productId: string
  productName: string
  productImage?: string
  quantity: number
  price: number
}

// API Response types
export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

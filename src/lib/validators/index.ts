import { z } from 'zod'

// Order / Checkout validators
export const checkoutStep1Schema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid Nigerian phone number').regex(/^(\+234|0)[789]\d{9}$/, 'Enter a valid Nigerian phone number (+234XXXXXXXXXX or 0XXXXXXXXXX)'),
})

export const checkoutStep2Schema = z.object({
  street: z.string().min(5, 'Please enter your street address'),
  city: z.string().min(2, 'Please enter your city'),
  state: z.string().min(2, 'Please select your state'),
  instructions: z.string().optional(),
})

export const paymentMethodSchema = z.object({
  method: z.enum(['PAYSTACK', 'FLUTTERWAVE', 'BANK_TRANSFER', 'PAY_ON_DELIVERY']),
})

export const fullCheckoutSchema = checkoutStep1Schema
  .merge(checkoutStep2Schema)
  .merge(paymentMethodSchema)

export type CheckoutStep1 = z.infer<typeof checkoutStep1Schema>
export type CheckoutStep2 = z.infer<typeof checkoutStep2Schema>
export type PaymentMethod = z.infer<typeof paymentMethodSchema>
export type FullCheckout = z.infer<typeof fullCheckoutSchema>

// Product validators (admin)
export const productSchema = z.object({
  name: z.string().min(2, 'Product name is required'),
  description: z.string().min(10, 'Please add a description'),
  shortDesc: z.string().optional(),
  price: z.number().positive('Price must be greater than 0'),
  comparePrice: z.number().optional(),
  categoryId: z.string().min(1, 'Please select a category'),
  images: z.array(z.string().url()).min(1, 'Please add at least one image'),
  isFeatured: z.boolean().default(false),
  isActive: z.boolean().default(true),
  stock: z.number().int().min(0).default(0),
  sku: z.string().optional(),
  brand: z.string().optional(),
  tags: z.array(z.string()).default([]),
  weight: z.number().optional(),
})

export type ProductFormData = z.infer<typeof productSchema>

// User auth validators
export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  password: z.string().min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(1, 'Password is required'),
})

export type RegisterFormData = z.infer<typeof registerSchema>
export type LoginFormData = z.infer<typeof loginSchema>

// Contact form
export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(120, 'Name is too long'),
  email: z.string().trim().email('Please enter a valid email'),
  phone: z.string().trim().max(30, 'Phone number is too long').optional().or(z.literal('')),
  subject: z.string().trim().min(3, 'Subject is required').max(150, 'Subject is too long'),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(5000, 'Message is too long'),
})

export type ContactFormData = z.infer<typeof contactSchema>

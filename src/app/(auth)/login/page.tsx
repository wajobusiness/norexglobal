'use client'

import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Eye, EyeOff, Mail, Lock, ArrowRight } from 'lucide-react'
import { useState } from 'react'

const schema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})
type FormData = z.infer<typeof schema>

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 1000))
    console.log('Login:', data)
  }

  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-brand-blue flex items-center justify-center shadow-blue">
              <span className="text-white font-black text-xl">N</span>
            </div>
            <div className="text-left">
              <p className="font-black text-sm text-neutral-900">NOREX</p>
              <p className="text-xs text-neutral-500">GLOBAL LIMITED</p>
            </div>
          </Link>
          <h1 className="text-2xl font-black text-neutral-900 mb-2">Welcome back</h1>
          <p className="text-neutral-600 text-sm">Sign in to your Norex account</p>
        </div>

        <div className="bg-white rounded-3xl shadow-soft border border-neutral-100 p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            <div>
              <label htmlFor="login-email" className="block text-sm font-semibold text-neutral-700 mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
                <input id="login-email" type="email" placeholder="your@email.com" {...register('email')}
                  className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm outline-none transition-colors ${errors.email ? 'border-red-400 bg-red-50' : 'border-neutral-200 focus:border-brand-blue'}`} />
              </div>
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label htmlFor="login-password" className="block text-sm font-semibold text-neutral-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
                <input id="login-password" type={showPassword ? 'text' : 'password'} placeholder="••••••••" {...register('password')}
                  className={`w-full pl-10 pr-11 py-3 rounded-xl border text-sm outline-none transition-colors ${errors.password ? 'border-red-400 bg-red-50' : 'border-neutral-200 focus:border-brand-blue'}`} />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600" aria-label={showPassword ? 'Hide password' : 'Show password'}>
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
              <div className="text-right mt-1">
                <Link href="/forgot-password" className="text-xs text-brand-blue hover:underline">Forgot password?</Link>
              </div>
            </div>

            <button type="submit" disabled={isSubmitting}
              className="btn-primary w-full justify-center disabled:opacity-60">
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </span>
              ) : (
                <span className="flex items-center gap-2">Sign In <ArrowRight size={16} /></span>
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-neutral-100 text-center">
            <p className="text-sm text-neutral-600">
              Don&apos;t have an account?{' '}
              <Link href="/register" className="text-brand-blue font-semibold hover:underline">Create one</Link>
            </p>
          </div>
        </div>

        <p className="text-center text-xs text-neutral-400 mt-6">
          By signing in, you agree to our{' '}
          <Link href="/terms" className="text-brand-blue hover:underline">Terms</Link> and{' '}
          <Link href="/privacy" className="text-brand-blue hover:underline">Privacy Policy</Link>
        </p>
      </div>
    </div>
  )
}

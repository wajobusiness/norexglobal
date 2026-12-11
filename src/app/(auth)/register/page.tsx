'use client'

import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Eye, EyeOff, Mail, Lock, User, Phone, ArrowRight } from 'lucide-react'
import { useState } from 'react'

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})
type FormData = z.infer<typeof schema>

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 1000))
    console.log('Register:', data)
  }

  const Field = ({ id, label, type = 'text', placeholder, reg, error, Icon, extra }: {
    id: string; label: string; type?: string; placeholder: string
    reg: ReturnType<typeof register>; error?: string; Icon: React.ElementType; extra?: React.ReactNode
  }) => (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-neutral-700 mb-1.5">{label}</label>
      <div className="relative">
        <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
        <input id={id} type={type} placeholder={placeholder} {...reg}
          className={`w-full pl-10 ${extra ? 'pr-11' : 'pr-4'} py-3 rounded-xl border text-sm outline-none transition-colors ${error ? 'border-red-400 bg-red-50' : 'border-neutral-200 focus:border-brand-blue'}`} />
        {extra}
      </div>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  )

  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-4 py-16">
      <div className="w-full max-w-md">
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
          <h1 className="text-2xl font-black text-neutral-900 mb-2">Create an account</h1>
          <p className="text-neutral-600 text-sm">Join Norex Global and start shopping</p>
        </div>

        <div className="bg-white rounded-3xl shadow-soft border border-neutral-100 p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <Field id="reg-name" label="Full Name" placeholder="Your full name" reg={register('name')} error={errors.name?.message} Icon={User} />
            <Field id="reg-email" label="Email Address" type="email" placeholder="your@email.com" reg={register('email')} error={errors.email?.message} Icon={Mail} />
            <Field id="reg-phone" label="Phone Number" type="tel" placeholder="+234 805 826 0113" reg={register('phone')} error={errors.phone?.message} Icon={Phone} />
            <Field
              id="reg-password" label="Password" type={showPassword ? 'text' : 'password'} placeholder="Min. 8 characters"
              reg={register('password')} error={errors.password?.message} Icon={Lock}
              extra={
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600" aria-label="Toggle password">
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              }
            />
            <Field id="reg-confirm" label="Confirm Password" type={showPassword ? 'text' : 'password'} placeholder="Repeat password"
              reg={register('confirmPassword')} error={errors.confirmPassword?.message} Icon={Lock} />

            <button type="submit" disabled={isSubmitting} className="btn-primary w-full justify-center mt-2 disabled:opacity-60">
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Creating account...
                </span>
              ) : (
                <span className="flex items-center gap-2">Create Account <ArrowRight size={16} /></span>
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-neutral-100 text-center">
            <p className="text-sm text-neutral-600">
              Already have an account?{' '}
              <Link href="/login" className="text-brand-blue font-semibold hover:underline">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

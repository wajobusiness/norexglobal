// Paystack payment utilities for Norex Global Limited

const PAYSTACK_SECRET = process.env.PAYSTACK_SECRET_KEY || ''
const PAYSTACK_BASE = 'https://api.paystack.co'

export async function initializePaystackTransaction({
  email,
  amount, // in kobo (multiply NGN by 100)
  reference,
  callbackUrl,
  metadata,
}: {
  email: string
  amount: number
  reference: string
  callbackUrl: string
  metadata?: Record<string, unknown>
}) {
  const response = await fetch(`${PAYSTACK_BASE}/transaction/initialize`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${PAYSTACK_SECRET}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email,
      amount: Math.round(amount * 100), // convert to kobo
      reference,
      callback_url: callbackUrl,
      metadata,
    }),
  })

  if (!response.ok) {
    throw new Error(`Paystack initialization failed: ${response.statusText}`)
  }

  const data = await response.json()
  return data.data as { authorization_url: string; access_code: string; reference: string }
}

export async function verifyPaystackTransaction(reference: string) {
  const response = await fetch(`${PAYSTACK_BASE}/transaction/verify/${reference}`, {
    headers: { Authorization: `Bearer ${PAYSTACK_SECRET}` },
  })

  if (!response.ok) {
    throw new Error(`Paystack verification failed: ${response.statusText}`)
  }

  const data = await response.json()
  return data.data as {
    status: 'success' | 'failed' | 'abandoned'
    amount: number
    reference: string
    paid_at: string
    channel: string
    currency: string
  }
}

export function verifyPaystackWebhook(payload: string, signature: string): boolean {
  const crypto = require('crypto')
  const hash = crypto
    .createHmac('sha512', process.env.PAYSTACK_WEBHOOK_SECRET || '')
    .update(payload)
    .digest('hex')
  return hash === signature
}

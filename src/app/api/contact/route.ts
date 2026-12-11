import { NextResponse } from 'next/server'
import { contactSchema } from '@/lib/validators'
import { sendContactNotification } from '@/lib/email'

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null)
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { success: false, error: 'Invalid request payload.' },
        { status: 400 }
      )
    }

    const parsed = contactSchema.safeParse(body)
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]
      return NextResponse.json(
        {
          success: false,
          error: firstIssue?.message || 'Please check the form fields and try again.',
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      )
    }

    const delivery = await sendContactNotification(parsed.data)

    return NextResponse.json({
      success: true,
      message: 'Your message has been received. Our team will get back to you within 24 hours.',
      data: delivery,
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to send message.'
    console.error('[Contact API Error]:', message)

    if (message.startsWith('EMAIL_NOT_CONFIGURED')) {
      return NextResponse.json(
        {
          success: false,
          error: 'Email delivery is not configured yet. Please set RESEND_API_KEY in your environment settings or call us directly.',
        },
        { status: 503 }
      )
    }

    return NextResponse.json(
      {
        success: false,
        error: 'We could not deliver your message right now. Please try again shortly or reach us by phone.',
      },
      { status: 500 }
    )
  }
}

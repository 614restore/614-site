import { NextRequest, NextResponse } from 'next/server'
import { put } from '@vercel/blob'

function clean(value: unknown, max = 200) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

const phoneDigits = (value: string) => value.replace(/\D/g, '')

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  const referrerName = clean(body.referrerName)
  const referrerPhone = clean(body.referrerPhone, 40)
  const neighborName = clean(body.neighborName)
  const neighborPhone = clean(body.neighborPhone, 40)
  const neighborAddress = clean(body.neighborAddress, 300)
  const notes = clean(body.notes, 500)

  if (!referrerName || phoneDigits(referrerPhone).length < 10 || !neighborName || phoneDigits(neighborPhone).length < 10) {
    return NextResponse.json(
      { error: 'Please include your name and phone, plus your neighbor’s name and phone.' },
      { status: 400 }
    )
  }

  const submission = {
    referrerName,
    referrerPhone,
    neighborName,
    neighborPhone,
    neighborAddress,
    notes,
    submittedAt: new Date().toISOString(),
  }

  try {
    const key = `referrals/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.json`
    await put(key, JSON.stringify(submission, null, 2), {
      access: 'public',
      contentType: 'application/json',
      addRandomSuffix: false,
    })
  } catch (err) {
    console.error('Referral submission failed to save', err)
    return NextResponse.json(
      { error: 'Something went wrong saving your referral. Please call (614) 808-8899 instead.' },
      { status: 500 }
    )
  }

  return NextResponse.json({ ok: true })
}

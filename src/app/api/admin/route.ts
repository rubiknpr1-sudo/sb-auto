import { NextResponse } from 'next/server'

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Goodday110323'

export async function POST(request: Request) {
  try {
    const { password } = await request.json()
    if (password === ADMIN_PASSWORD) {
      return NextResponse.json({ success: true, token: ADMIN_PASSWORD })
    }
    return NextResponse.json({ error: 'Неверный пароль' }, { status: 401 })
  } catch {
    return NextResponse.json({ error: 'Ошибка' }, { status: 500 })
  }
}

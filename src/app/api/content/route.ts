import { NextResponse } from 'next/server'
import { readFileSync, writeFileSync } from 'fs'
import { join } from 'path'

const CONTENT_PATH = join(process.cwd(), 'src/data/content.json')
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Goodday110323'

function checkAuth(request: Request): boolean {
  const auth = request.headers.get('Authorization')
  if (!auth) return false
  const token = auth.replace('Bearer ', '')
  return token === ADMIN_PASSWORD
}

function getContent() {
  const raw = readFileSync(CONTENT_PATH, 'utf-8')
  return JSON.parse(raw)
}

function saveContent(data: Record<string, unknown>) {
  writeFileSync(CONTENT_PATH, JSON.stringify(data, null, 2), 'utf-8')
}

export async function GET() {
  try {
    const content = getContent()
    return NextResponse.json(content)
  } catch {
    return NextResponse.json({ error: 'Ошибка чтения контента' }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  if (!checkAuth(request)) {
    return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
  }

  try {
    const body = await request.json()
    const content = getContent()
    const updated = { ...content, ...body }
    saveContent(updated)
    return NextResponse.json({ success: true, data: updated })
  } catch {
    return NextResponse.json({ error: 'Ошибка сохранения' }, { status: 500 })
  }
}

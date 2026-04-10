import { NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { existsSync } from 'fs'

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Goodday110323'

function checkAuth(request: Request): boolean {
  const auth = request.headers.get('Authorization')
  if (!auth) return false
  return auth.replace('Bearer ', '') === ADMIN_PASSWORD
}

export async function POST(request: Request) {
  if (!checkAuth(request)) {
    return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
  }

  try {
    const formData = await request.formData()
    const file = formData.get('file') as File | null
    const folder = (formData.get('folder') as string) || 'services'

    if (!file) {
      return NextResponse.json({ error: 'Файл не передан' }, { status: 400 })
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'video/mp4', 'video/webm', 'video/quicktime']
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: 'Недопустимый формат файла' }, { status: 400 })
    }

    const maxSize = file.type.startsWith('video/') ? 100 * 1024 * 1024 : 10 * 1024 * 1024
    if (file.size > maxSize) {
      return NextResponse.json({ error: `Файл слишком большой (макс. ${file.type.startsWith('video/') ? '100' : '10'} МБ)` }, { status: 400 })
    }

    const uploadDir = join(process.cwd(), 'public/uploads', folder)
    if (!existsSync(uploadDir)) {
      await mkdir(uploadDir, { recursive: true })
    }

    const ext = file.name.split('.').pop() || 'jpg'
    const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`
    const filePath = join(uploadDir, safeName)

    const bytes = await file.arrayBuffer()
    await writeFile(filePath, Buffer.from(bytes))

    const url = `/uploads/${folder}/${safeName}`
    return NextResponse.json({ success: true, url, filename: safeName })
  } catch {
    return NextResponse.json({ error: 'Ошибка загрузки файла' }, { status: 500 })
  }
}

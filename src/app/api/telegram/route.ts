import { NextResponse } from 'next/server'

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || ''
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID || ''

export async function POST(request: Request) {
  try {
    const { name, phone, car, service, message } = await request.json()

    if (!name || !phone) {
      return NextResponse.json({ error: 'Имя и телефон обязательны' }, { status: 400 })
    }

    const text = [
      '🚗 *Новая заявка с сайта СБ-Авто*',
      '',
      `👤 *Имя:* ${escapeMarkdown(name)}`,
      `📱 *Телефон:* ${phone.replace(/\D/g, '').replace(/^(\d)/, '+$1')}`,
      car ? `🚘 *Авто:* ${escapeMarkdown(car)}` : '',
      service ? `🔧 *Услуга:* ${escapeMarkdown(service)}` : '',
      message ? `💬 *Комментарий:* ${escapeMarkdown(message)}` : '',
      '',
      `📅 *Дата:* ${new Date().toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' })}`,
    ]
      .filter(Boolean)
      .join('\n')

    if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
      console.log('Telegram не настроен. Заявка:', { name, phone, car, service, message })
      return NextResponse.json({ success: true, message: 'Заявка получена (Telegram не настроен)' })
    }

    const telegramUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`

    const res = await fetch(telegramUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text,
        parse_mode: 'Markdown',
      }),
    })

    if (!res.ok) {
      const error = await res.text()
      console.error('Telegram API error:', error)
      return NextResponse.json({ error: 'Ошибка отправки в Telegram' }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json({ error: 'Внутренняя ошибка сервера' }, { status: 500 })
  }
}

function escapeMarkdown(text: string): string {
  return text.replace(/[_*`\[]/g, '\\$&')
}

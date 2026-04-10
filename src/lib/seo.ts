import { readFileSync } from 'fs'
import { join } from 'path'
import type { Metadata } from 'next'

function getSeoData() {
  try {
    const raw = readFileSync(join(process.cwd(), 'src/data/content.json'), 'utf-8')
    const content = JSON.parse(raw)
    return content.seo || null
  } catch {
    return null
  }
}

export function getPageMetadata(pageKey: string): Metadata {
  const seo = getSeoData()
  const page = seo?.pages?.[pageKey]
  const global = seo?.global

  const title = page?.title || global?.title || 'СБ-Авто | Студия детейлинга в Краснодаре'
  const description = page?.description || global?.description || ''

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      locale: 'ru_RU',
      type: 'website',
    },
  }
}

import type { Metadata } from 'next'
import { readFileSync } from 'fs'
import { join } from 'path'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CookieBanner from '@/components/CookieBanner'
import AnalyticsScripts from '@/components/AnalyticsScripts'

function getSeoData() {
  try {
    const raw = readFileSync(join(process.cwd(), 'src/data/content.json'), 'utf-8')
    const content = JSON.parse(raw)
    return content.seo || null
  } catch {
    return null
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const seo = getSeoData()

  const title = seo?.global?.title || 'СБ-Авто | Студия детейлинга в Краснодаре'
  const description = seo?.global?.description || 'Профессиональный детейлинг в Краснодаре. Оклейка защитной плёнкой, полировка, химчистка салона, шумоизоляция, перешив салона, фары и колёса. Премиальное качество.'
  const keywords = seo?.global?.keywords || 'детейлинг Краснодар, оклейка PPF, полировка авто, химчистка салона, шумоизоляция, СБ-Авто, перешив салона'

  return {
    title,
    description,
    keywords,
    openGraph: {
      title,
      description,
      locale: 'ru_RU',
      type: 'website',
      ...(seo?.global?.ogImage ? { images: [seo.global.ogImage] } : {}),
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
        { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
      apple: [
        { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
      ],
    },
    ...(seo?.yandexVerification ? { verification: { yandex: seo.yandexVerification, ...(seo?.googleVerification ? { google: seo.googleVerification } : {}) } } : seo?.googleVerification ? { verification: { google: seo.googleVerification } } : {}),
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const seo = getSeoData()

  return (
    <html lang="ru" className="scroll-smooth">
      <body className="min-h-screen">
        <Header />
        <main>{children}</main>
        <Footer />
        <CookieBanner />
        <AnalyticsScripts
          yandexMetrika={seo?.yandexMetrika || ''}
          googleAnalytics={seo?.googleAnalytics || ''}
        />
      </body>
    </html>
  )
}

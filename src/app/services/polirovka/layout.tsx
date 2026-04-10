import { getPageMetadata } from '@/lib/seo'

export const metadata = getPageMetadata('polirovka')

export default function PolirovkaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}

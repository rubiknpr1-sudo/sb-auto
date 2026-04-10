import { getPageMetadata } from '@/lib/seo'

export const metadata = getPageMetadata('himchistka')

export default function HimchistkaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}

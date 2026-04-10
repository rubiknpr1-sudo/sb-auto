import { getPageMetadata } from '@/lib/seo'

export const metadata = getPageMetadata('oklejka')

export default function OklejkaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}

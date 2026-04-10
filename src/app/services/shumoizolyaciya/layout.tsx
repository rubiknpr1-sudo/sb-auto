import { getPageMetadata } from '@/lib/seo'

export const metadata = getPageMetadata('shumoizolyaciya')

export default function ShumoizolyaciyaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}

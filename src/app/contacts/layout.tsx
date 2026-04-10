import { getPageMetadata } from '@/lib/seo'

export const metadata = getPageMetadata('contacts')

export default function ContactsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}

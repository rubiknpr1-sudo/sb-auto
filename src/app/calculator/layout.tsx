import { getPageMetadata } from '@/lib/seo'

export const metadata = getPageMetadata('calculator')

export default function CalculatorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}

import { getPageMetadata } from '@/lib/seo'

export const metadata = getPageMetadata('visualizer')

export default function VisualizerLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}

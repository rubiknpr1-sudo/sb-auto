'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import Image from 'next/image'
import { reachGoal } from '@/lib/metrika'

const navItems = [
  { name: 'Услуги', href: '/#services' },
  { name: 'О нас', href: '/#about' },
  { name: 'Процесс', href: '/#process' },
  { name: 'Отзывы', href: '/#reviews' },
  { name: 'FAQ', href: '/#faq' },
  { name: 'Контакты', href: '/#contacts' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      const sections = ['services', 'about', 'process', 'reviews', 'faq', 'contacts']
      for (const id of sections.reverse()) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < 200) {
          setActiveSection(id)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setIsOpen(false)
    if (pathname === '/' && href.startsWith('/#')) {
      const el = document.querySelector(href.replace('/', ''))
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? 'bg-dark-950/70 backdrop-blur-2xl border-b border-white/[0.06] shadow-2xl shadow-black/30'
            : 'bg-transparent'
        }`}
      >
        <div className="container-custom mx-auto">
          <div className="flex items-center justify-between h-20 px-4 md:px-8">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <motion.div whileHover={{ scale: 1.05, rotate: -3 }} whileTap={{ scale: 0.95 }} className="relative">
                <Image src="/logo.png" alt="СБ-Авто" width={64} height={64} className="w-16 h-16 object-contain drop-shadow-lg brightness-[1.5]" />
              </motion.div>
              <div>
                <span className="text-xl font-black tracking-tight">СБ-Авто</span>
                <span className="hidden sm:block text-[10px] text-dark-500 uppercase tracking-[0.25em] font-medium">Студия детейлинга</span>
              </div>
            </Link>

            {/* Nav */}
            <nav className="hidden lg:flex items-center gap-0.5">
              {navItems.map((item) => {
                const sectionId = item.href.replace('/#', '')
                const isActive = activeSection === sectionId
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => handleNavClick(item.href)}
                    className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                      isActive ? 'text-primary-400' : 'text-dark-400 hover:text-white'
                    }`}
                  >
                    {item.name}
                    {isActive && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute inset-0 bg-primary-500/10 rounded-lg border border-primary-500/20"
                        transition={{ type: 'spring', duration: 0.5 }}
                      />
                    )}
                  </Link>
                )
              })}
            </nav>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a href="tel:+78612560610" onClick={() => reachGoal('phone_click')} className="flex items-center gap-2 text-sm text-dark-400 hover:text-primary-400 transition-colors duration-300">
                <div className="w-8 h-8 rounded-lg bg-primary-500/10 flex items-center justify-center">
                  <Phone className="w-3.5 h-3.5 text-primary-500" />
                </div>
                <span className="font-semibold">+7 (861) 256-06-10</span>
              </a>
              <Link href="/#contacts" onClick={() => handleNavClick('/#contacts')} className="btn-primary !px-6 !py-2.5 text-sm">
                Записаться
              </Link>
            </div>

            {/* Mobile toggle */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-dark-400 hover:text-white transition-colors"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden bg-dark-950/95 backdrop-blur-2xl border-b border-white/5"
            >
              <div className="px-4 py-6 space-y-1">
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => handleNavClick(item.href)}
                      className="block px-4 py-3 text-dark-300 hover:text-primary-400 hover:bg-primary-500/5 rounded-xl transition-colors font-medium"
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
                <div className="pt-4 border-t border-white/5 mt-4 space-y-1">
                  <a href="tel:+78612560610" onClick={() => reachGoal('phone_click')} className="flex items-center gap-2 px-4 py-3 text-dark-300 font-semibold">
                    <Phone className="w-5 h-5" /> +7 (861) 256-06-10
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  )
}

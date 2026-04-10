'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const accepted = localStorage.getItem('cookie-consent')
    if (!accepted) {
      const timer = setTimeout(() => setVisible(true), 1000)
      return () => clearTimeout(timer)
    }
  }, [])

  const accept = () => {
    localStorage.setItem('cookie-consent', '1')
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 md:max-w-md z-50"
        >
          <div className="glass-card p-5 md:p-6 border-primary-500/10 shadow-2xl shadow-black/40">
            <p className="text-sm text-dark-300 leading-relaxed mb-4">
              Используя этот сайт, вы соглашаетесь на использование файлов cookie.{' '}
              <Link href="/privacy" className="text-primary-400 hover:text-primary-300 underline underline-offset-2 transition-colors">
                Подробнее
              </Link>
            </p>
            <button
              onClick={accept}
              className="btn-primary !px-8 !py-2.5 text-sm w-full md:w-auto"
            >
              OK
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

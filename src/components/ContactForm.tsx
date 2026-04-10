'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, CheckCircle, Loader2, User, Phone, MessageSquare } from 'lucide-react'
import Link from 'next/link'
import CarAutocomplete from '@/components/CarAutocomplete'
import { reachGoal } from '@/lib/metrika'

interface ContactFormProps {
  selectedService?: string
}

export default function ContactForm({ selectedService }: ContactFormProps) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    car: '',
    service: selectedService || '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [agreed, setAgreed] = useState(false)

  const services = [
    'Оклейка защитной плёнкой',
    'Полировка кузова',
    'Химчистка салона',
    'Шумоизоляция',
    'Другое',
  ]

  const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, '')
    // Убираем 7 или 8 в начале если есть
    const clean = digits.startsWith('7') ? digits.slice(1) : digits.startsWith('8') ? digits.slice(1) : digits
    const d = clean.slice(0, 10)
    let result = '+7'
    if (d.length > 0) result += ' (' + d.slice(0, 3)
    if (d.length >= 3) result += ') '
    if (d.length > 3) result += d.slice(3, 6)
    if (d.length > 6) result += '-' + d.slice(6, 8)
    if (d.length > 8) result += '-' + d.slice(8, 10)
    return result
  }

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value)
    setForm({ ...form, phone: formatted })
  }

  const handlePhoneFocus = () => {
    if (!form.phone) {
      setForm({ ...form, phone: '+7' })
    }
  }

  const handlePhoneKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Не даём удалить "+7"
    if ((e.key === 'Backspace' || e.key === 'Delete') && form.phone.length <= 2) {
      e.preventDefault()
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')

    try {
      const res = await fetch('/api/telegram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (res.ok) {
        setStatus('success')
        reachGoal('form_submit')
        setForm({ name: '', phone: '', car: '', service: '', message: '' })
        setTimeout(() => setStatus('idle'), 5000)
      } else {
        setStatus('error')
        setTimeout(() => setStatus('idle'), 3000)
      }
    } catch {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Name */}
      <div className="relative">
        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-600" />
        <input
          type="text"
          required
          placeholder="Ваше имя"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full pl-12 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-dark-600
                     focus:outline-none focus:border-primary-500/50 focus:bg-white/10 focus:ring-1 focus:ring-primary-500/20
                     transition-all duration-300"
        />
      </div>

      {/* Phone */}
      <div className="relative">
        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-600" />
        <input
          type="tel"
          required
          placeholder="+7 (___) ___-__-__"
          value={form.phone}
          onChange={handlePhoneChange}
          onFocus={handlePhoneFocus}
          onKeyDown={handlePhoneKeyDown}
          className="w-full pl-12 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-dark-600
                     focus:outline-none focus:border-primary-500/50 focus:bg-white/10 focus:ring-1 focus:ring-primary-500/20
                     transition-all duration-300"
        />
      </div>

      {/* Car */}
      <CarAutocomplete
        value={form.car}
        onChange={(val) => setForm({ ...form, car: val })}
      />

      {/* Service Select */}
      <select
        value={form.service}
        onChange={(e) => setForm({ ...form, service: e.target.value })}
        className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white
                   focus:outline-none focus:border-primary-500/50 focus:bg-white/10 focus:ring-1 focus:ring-primary-500/20
                   transition-all duration-300 appearance-none cursor-pointer"
      >
        <option value="" className="bg-dark-900">Выберите услугу</option>
        {services.map((s) => (
          <option key={s} value={s} className="bg-dark-900">{s}</option>
        ))}
      </select>

      {/* Message */}
      <div className="relative">
        <MessageSquare className="absolute left-4 top-3.5 w-4 h-4 text-dark-600" />
        <textarea
          placeholder="Дополнительный комментарий"
          rows={3}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full pl-12 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-dark-600
                     focus:outline-none focus:border-primary-500/50 focus:bg-white/10 focus:ring-1 focus:ring-primary-500/20
                     transition-all duration-300 resize-none"
        />
      </div>

      {/* Consent checkbox */}
      <label className="flex items-start gap-3 cursor-pointer group">
        <div className="relative flex-shrink-0 mt-0.5">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="sr-only peer"
          />
          <div className="w-5 h-5 rounded-md border border-white/20 bg-white/5 peer-checked:bg-primary-500 peer-checked:border-primary-500 transition-all duration-200 flex items-center justify-center">
            {agreed && (
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
        </div>
        <span className="text-xs text-dark-400 leading-relaxed">
          Я согласен(-на) с{' '}
          <Link href="/privacy" className="text-primary-400 hover:text-primary-300 underline underline-offset-2 transition-colors">
            политикой конфиденциальности
          </Link>.
        </span>
      </label>

      {/* Submit */}
      <motion.button
        type="submit"
        disabled={!agreed || status === 'sending' || status === 'success'}
        whileHover={agreed ? { scale: 1.02 } : {}}
        whileTap={agreed ? { scale: 0.98 } : {}}
        className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <AnimatePresence mode="wait">
          {status === 'idle' && (
            <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
              <Send className="w-4 h-4" /> Отправить заявку
            </motion.span>
          )}
          {status === 'sending' && (
            <motion.span key="sending" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" /> Отправка...
            </motion.span>
          )}
          {status === 'success' && (
            <motion.span key="success" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2 text-green-400">
              <CheckCircle className="w-4 h-4" /> Заявка отправлена!
            </motion.span>
          )}
          {status === 'error' && (
            <motion.span key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-red-400">
              Ошибка. Попробуйте снова.
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </form>
  )
}

'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { Shield, Sparkles, SprayCan, Volume2, ArrowRight, Star, Clock, Award, Users, Phone, Wrench, CheckCircle, ChevronDown, Flame, Zap, ArrowDown, Palette } from 'lucide-react'
import Link from 'next/link'
import ContactForm from '@/components/ContactForm'
import ParticlesBackground from '@/components/ParticlesBackground'
import { InlineEditProvider, EditableText } from '@/components/InlineEdit'
import { reachGoal } from '@/lib/metrika'

/* ────────────────────────────── UI MAPPINGS (icons, routes, gradients) ────────────────────────────── */

const serviceUI: Record<string, { icon: typeof Shield; href: string; gradient: string }> = {
  oklejka: { icon: Shield, href: '/services/oklejka', gradient: 'from-orange-500 to-red-500' },
  polirovka: { icon: Sparkles, href: '/services/polirovka', gradient: 'from-amber-500 to-orange-500' },
  himchistka: { icon: SprayCan, href: '/services/himchistka', gradient: 'from-red-500 to-pink-500' },
  shumoizolyaciya: { icon: Volume2, href: '/services/shumoizolyaciya', gradient: 'from-yellow-500 to-amber-500' },
}

const processIcons = [Phone, CheckCircle, Wrench, Star]
const advantageIcons = [Award, Star, Clock, Users]
const advantageColors = ['from-orange-500 to-red-500', 'from-amber-500 to-orange-500', 'from-red-500 to-pink-500', 'from-yellow-500 to-amber-500']

/* eslint-disable @typescript-eslint/no-explicit-any */
interface ContentData {
  hero: { title: string; subtitle: string; description: string; image: string; video: string }
  services: any[]
  reviews: any[]
  processSteps: any[]
  stats: any[]
  faq: any[]
  about: { title: string; description: string; advantages: any[] }
  extraServices?: any[]
}

/* ────────────────────────────── SUB-COMPONENTS ────────────────────────────── */

function HeroMedia() {
  const [media, setMedia] = useState<{ video: string; image: string }>({ video: '', image: '/uploads/services/hero.jpg' })

  useEffect(() => {
    fetch('/api/content')
      .then((r) => r.json())
      .then((data) => {
        if (data.hero) setMedia({ video: data.hero.video || '', image: data.hero.image || '/uploads/services/hero.jpg' })
      })
      .catch(() => {})
  }, [])

  if (media.video) {
    return (
      <>
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover" key={media.video}>
            <source src={media.video} type="video/mp4" />
          </video>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-dark-950/40 via-dark-950/60 to-dark-950" />
      </>
    )
  }

  return (
    <>
      <div className="absolute inset-0 opacity-30">
        <Image src={media.image} alt="" fill className="object-cover" priority />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950/50 via-dark-950/70 to-dark-950" />
    </>
  )
}

function AnimatedCounter({ end, suffix = '', label, labelPath }: { end: number; suffix?: string; label: string; labelPath?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const step = end / 60
    const timer = setInterval(() => {
      start += step
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [isInView, end])

  return (
    <div ref={ref} className="relative group">
      <div className="absolute -inset-4 bg-gradient-to-br from-primary-500/10 to-accent-red/5 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      <div className="relative glass-card p-6 text-center hover:border-primary-500/30 transition-all duration-500">
        <div className="text-4xl md:text-5xl font-black gradient-text-fire mb-2">
          {count}{suffix}
        </div>
        <div className="text-sm text-dark-400 font-medium">{labelPath ? <EditableText path={labelPath}>{label}</EditableText> : label}</div>
      </div>
    </div>
  )
}

function FAQItem({ q, a, index, qPath, aPath }: { q: string; a: string; index: number; qPath?: string; aPath?: string }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
    >
      <div className="glass-card overflow-hidden group hover:border-primary-500/20 transition-all duration-500">
        <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors">
          <div className="flex items-center gap-4">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold transition-all duration-300 ${open ? 'bg-primary-500 text-white' : 'bg-primary-500/10 text-primary-400'}`}>
              {index + 1}
            </div>
            <span className="font-medium pr-4">{qPath ? <EditableText path={qPath}>{q}</EditableText> : q}</span>
          </div>
          <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }}>
            <ChevronDown className="w-5 h-5 text-primary-400 flex-shrink-0" />
          </motion.div>
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="px-6 pb-6 pl-[72px]">
                <p className="text-sm text-dark-400 leading-relaxed">{aPath ? <EditableText path={aPath} multiline>{a}</EditableText> : a}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

function RevealText({ children, className = '' }: { children: string; className?: string }) {
  const words = children.split(' ')
  return (
    <span className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.3 + i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block mr-[0.3em]"
        >
          {word}
        </motion.span>
      ))}
    </span>
  )
}

function FloatingShape({ className, delay = 0 }: { className: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: delay + 1, duration: 1, ease: 'easeOut' }}
      className={`absolute pointer-events-none ${className}`}
    >
      <motion.div
        animate={{ y: [-20, 20, -20], rotate: [0, 180, 360] }}
        transition={{ duration: 15 + delay * 3, repeat: Infinity, ease: 'linear' }}
        className="w-full h-full"
      />
    </motion.div>
  )
}

/* ────────────────────────────── MAIN PAGE ────────────────────────────── */

export default function HomePage() {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.9])

  const [content, setContent] = useState<ContentData | null>(null)
  useEffect(() => {
    fetch('/api/content').then(r => r.json()).then(setContent).catch(() => {})
  }, [])

  const services = (content?.services || []).map((s: any) => ({
    ...s,
    ...(serviceUI[s.id] || { icon: Shield, href: `/services/${s.id}`, gradient: 'from-orange-500 to-red-500' }),
  }))
  const cSteps = (content?.processSteps || []).map((s: any, i: number) => ({ ...s, icon: processIcons[i] || Wrench }))
  const cStats = content?.stats || []
  const cReviews = content?.reviews || []
  const cFaq = content?.faq || []
  const cAbout = content?.about || { title: 'Почему СБ-Авто', description: '', advantages: [] }

  return (
    <InlineEditProvider content={content} onContentChange={setContent}>
      {/* ═══════════════════════════ HERO ═══════════════════════════ */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
        <ParticlesBackground />

        {/* Animated background gradients */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-900/20 via-dark-950 to-red-900/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-transparent to-transparent" />
          <motion.div style={{ y: heroY }} className="absolute inset-0">
            <HeroMedia />
          </motion.div>
        </div>

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(rgba(249,115,22,0.3) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />

        {/* Floating geometric decorations */}
        <FloatingShape className="top-[15%] right-[10%] w-20 h-20 border border-primary-500/20 rounded-2xl rotate-12" delay={0} />
        <FloatingShape className="bottom-[25%] left-[5%] w-16 h-16 border border-amber-500/15 rounded-full" delay={1} />
        <FloatingShape className="top-[40%] right-[25%] w-3 h-3 bg-primary-500/40 rounded-full" delay={0.5} />
        <FloatingShape className="bottom-[40%] left-[20%] w-4 h-4 bg-red-500/30 rounded-full" delay={2} />

        <motion.div style={{ opacity: heroOpacity, scale: heroScale }} className="container-custom mx-auto section-padding relative z-10">
          <div className="max-w-5xl">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 glass rounded-full mb-10 border-primary-500/20"
            >
              <div className="relative flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-green-400" />
                <div className="absolute w-2 h-2 rounded-full bg-green-400 animate-ping" />
              </div>
              <span className="text-xs font-semibold text-dark-300 uppercase tracking-wider">Детейлинг-студия в Краснодаре</span>
              <Flame className="w-3.5 h-3.5 text-primary-500" />
            </motion.div>

            {/* Title with word reveal */}
            <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-black leading-[0.9] mb-8 tracking-tight">
              <RevealText className="block">Премиальный</RevealText>
              <span className="block">
                <motion.span
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                  className="gradient-text-fire inline-block"
                >
                  детейлинг
                </motion.span>
              </span>
              <RevealText className="block text-dark-300">вашего авто</RevealText>
            </h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.7 }}
              className="text-lg md:text-xl text-dark-400 max-w-2xl mb-12 leading-relaxed"
            >
              <EditableText path="hero.description" multiline>
                {content?.hero?.description || 'Защищаем, восстанавливаем и преображаем автомобили. Оклейка, полировка, химчистка и шумоизоляция от профессионалов с гарантией.'}
              </EditableText>
            </motion.p>

            {/* CTA buttons with glow */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.a
                href="#contacts"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary text-center group relative"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <Zap className="w-4 h-4" />
                  Записаться на услугу
                </span>
              </motion.a>
              <motion.a
                href="#services"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-outline text-center flex items-center justify-center gap-2"
              >
                Наши услуги
                <ArrowDown className="w-4 h-4" />
              </motion.a>
            </motion.div>

          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-[10px] text-dark-600 uppercase tracking-widest font-medium">Листайте</span>
            <div className="w-6 h-10 rounded-full border-2 border-primary-500/30 flex items-start justify-center p-1.5">
              <motion.div
                animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="w-1.5 h-2.5 rounded-full bg-primary-500"
              />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════════════════ УСЛУГИ ═══════════════════════════ */}
      <section id="services" className="section-padding relative overflow-hidden">
        {/* Section bg decoration */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
        <div className="absolute top-40 -right-40 w-80 h-80 bg-primary-500/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-40 -left-40 w-80 h-80 bg-red-500/5 rounded-full blur-[100px]" />

        <div className="container-custom mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6"
            >
              <Flame className="w-4 h-4 text-primary-500" />
              <span className="text-sm font-semibold text-primary-400 uppercase tracking-wider">Услуги</span>
            </motion.div>
            <h2 className="text-4xl md:text-6xl font-black mb-6">
              Что мы <span className="gradient-text-fire">делаем</span>
            </h2>
            <p className="text-dark-400 max-w-2xl mx-auto text-lg">
              Комплексный подход к уходу за вашим автомобилем с использованием премиальных материалов
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, i) => (
              <motion.div
                key={service.href}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link href={service.href} className="group block h-full">
                  <div className="relative h-full rounded-2xl overflow-hidden transition-all duration-700 group-hover:-translate-y-3">
                    {/* Animated border */}
                    <div className="absolute -inset-[1px] bg-gradient-to-br from-primary-500/30 via-transparent to-accent-red/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                    <div className="relative h-full bg-dark-900/80 backdrop-blur-sm border border-white/[0.06] rounded-2xl overflow-hidden group-hover:border-transparent group-hover:shadow-2xl group-hover:shadow-primary-500/20">
                      {/* Image with parallax */}
                      <div className="relative h-56 overflow-hidden">
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          className="object-cover transition-all duration-1000 group-hover:scale-110 group-hover:brightness-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/60 to-transparent" />

                        {/* Floating icon */}
                        <motion.div
                          whileHover={{ rotate: 15 }}
                          className="absolute top-5 left-5 w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/30 to-accent-red/20 backdrop-blur-md border border-white/10 flex items-center justify-center shadow-lg"
                        >
                          <service.icon className="w-5 h-5 text-primary-400" />
                        </motion.div>

                        {/* Price badge */}
                        <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-lg bg-dark-950/80 backdrop-blur-sm border border-white/10">
                          <span className="text-xs text-dark-500">от </span>
                          <span className="text-lg font-black gradient-text-fire">
                            <EditableText path={`services.${i}.priceFrom`}>{service.priceFrom}</EditableText>
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-7">
                        <h3 className="text-2xl font-bold mb-3 group-hover:text-primary-400 transition-colors duration-500">
                          <EditableText path={`services.${i}.title`}>{service.title}</EditableText>
                        </h3>
                        <p className="text-sm text-dark-400 mb-5 leading-relaxed">
                          <EditableText path={`services.${i}.description`} multiline>{service.description}</EditableText>
                        </p>

                        <ul className="space-y-2.5 mb-5">
                          {service.features.map((f: string, j: number) => (
                            <motion.li
                              key={j}
                              initial={{ opacity: 0, x: -10 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: 0.3 + j * 0.1 }}
                              className="flex items-center gap-3 text-sm text-dark-300"
                            >
                              <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${service.gradient} flex-shrink-0`} />
                              {f}
                            </motion.li>
                          ))}
                        </ul>

                        <div className="flex items-center gap-2 text-sm font-semibold text-dark-400 group-hover:text-primary-400 transition-all duration-500">
                          Подробнее
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-500" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Interactive tools CTA */}
        </div>
      </section>

      {/* ═══════════════════════════ ДОПОЛНИТЕЛЬНЫЕ УСЛУГИ ═══════════════════════════ */}
      {(content?.extraServices || []).length > 0 && (
        <section className="section-padding relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />
          <div className="container-custom mx-auto relative">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-center mb-16"
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6"
              >
                <Palette className="w-4 h-4 text-primary-500" />
                <span className="text-sm font-semibold text-primary-400 uppercase tracking-wider">Дополнительно</span>
              </motion.div>
              <h2 className="text-4xl md:text-6xl font-black mb-6">
                Дополнительные <span className="gradient-text-fire">услуги</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {(content?.extraServices || []).map((extra: any, i: number) => (
                <motion.div
                  key={extra.id || i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.6 }}
                >
                  <div className="glass-card p-8 h-full hover:border-primary-500/20 transition-all duration-500 group">
                    <h3 className="text-xl font-bold mb-6 group-hover:text-primary-400 transition-colors">
                      {extra.title}
                    </h3>
                    <ul className="space-y-3 mb-8">
                      {(extra.features || []).map((f: string, j: number) => (
                        <motion.li
                          key={j}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.3 + j * 0.08 }}
                          className="flex items-start gap-3 text-sm text-dark-300"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 flex-shrink-0" />
                          {f}
                        </motion.li>
                      ))}
                    </ul>
                    <Link
                      href="/#contacts"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-500/10 border border-primary-500/20 text-sm font-semibold text-primary-400 hover:bg-primary-500/20 transition-all duration-300"
                    >
                      Заказать услугу
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════════════════ О НАС ═══════════════════════════ */}
      <section id="about" className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-500/[0.02] to-transparent" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />

        <div className="container-custom mx-auto relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            {/* Left - text */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6"
              >
                <Award className="w-4 h-4 text-primary-500" />
                <span className="text-sm font-semibold text-primary-400 uppercase tracking-wider">О нас</span>
              </motion.div>

              <h2 className="text-4xl md:text-6xl font-black mb-8">
                <EditableText path="about.title">
                  {cAbout.title.includes('СБ-Авто') ? <>{cAbout.title.split('СБ-Авто')[0]}<span className="gradient-text-fire">СБ-Авто</span>{cAbout.title.split('СБ-Авто')[1]}</> : cAbout.title}
                </EditableText>
              </h2>
              <p className="text-dark-400 leading-relaxed mb-10 text-lg">
                <EditableText path="about.description" multiline>
                  {cAbout.description}
                </EditableText>
              </p>

              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-5">
                {cStats.map((stat: any, i: number) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} label={stat.label} labelPath={`stats.${i}.label`} />
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right - advantage cards */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="grid grid-cols-2 gap-5">
                {cAbout.advantages.map((adv: any, i: number) => {
                  const AdvIcon = advantageIcons[i] || Award
                  const color = advantageColors[i] || 'from-orange-500 to-red-500'
                  return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30, scale: 0.9 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.12, type: 'spring', damping: 15 }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="group"
                  >
                    <div className="glass-card p-7 text-center h-full hover:border-primary-500/30 transition-all duration-500 hover:shadow-lg hover:shadow-primary-500/10">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} bg-opacity-10 flex items-center justify-center mx-auto mb-5 shadow-lg`} style={{ background: `linear-gradient(135deg, var(--tw-gradient-from) / 0.15, var(--tw-gradient-to) / 0.05)` }}>
                        <AdvIcon className="w-6 h-6 text-primary-400" />
                      </div>
                      <h3 className="text-sm font-bold mb-2 group-hover:text-primary-400 transition-colors">
                        <EditableText path={`about.advantages.${i}.title`}>{adv.title}</EditableText>
                      </h3>
                      <p className="text-xs text-dark-500 leading-relaxed">
                        <EditableText path={`about.advantages.${i}.description`}>{adv.description}</EditableText>
                      </p>
                    </div>
                  </motion.div>
                  )
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════ ПРОЦЕСС ═══════════════════════════ */}
      <section id="process" className="section-padding relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />

        <div className="container-custom mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6"
            >
              <Wrench className="w-4 h-4 text-primary-500" />
              <span className="text-sm font-semibold text-primary-400 uppercase tracking-wider">Процесс</span>
            </motion.div>
            <h2 className="text-4xl md:text-6xl font-black mb-6">
              Как мы <span className="gradient-text-fire">работаем</span>
            </h2>
            <p className="text-dark-400 max-w-2xl mx-auto text-lg">Прозрачный процесс от заявки до результата</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
              {cSteps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="text-center group relative"
                >
                  {/* Arrow between steps (desktop only) */}
                  {i < cSteps.length - 1 && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + i * 0.25, duration: 0.5 }}
                      className="hidden lg:flex absolute top-[38px] -right-3 z-10 text-primary-500/40"
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </motion.div>
                  )}

                  {/* Step number */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + i * 0.2, type: 'spring', damping: 12 }}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-red text-white text-sm font-black flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary-500/30"
                  >
                    {step.step}
                  </motion.div>

                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.08 }}
                    transition={{ type: 'spring', damping: 15 }}
                    className="relative mx-auto mb-6"
                  >
                    <div className="absolute -inset-3 bg-gradient-to-br from-primary-500/20 to-accent-red/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-700" />
                    <div className="relative w-[76px] h-[76px] rounded-2xl bg-gradient-to-br from-primary-500/15 to-accent-red/10 border border-primary-500/20 flex items-center justify-center mx-auto group-hover:border-primary-500/50 transition-all duration-500">
                      <step.icon className="w-8 h-8 text-primary-400 group-hover:text-primary-300 transition-colors" />
                    </div>
                  </motion.div>

                  <h3 className="text-lg font-bold mb-3 group-hover:text-primary-400 transition-colors">
                    <EditableText path={`processSteps.${i}.title`}>{step.title}</EditableText>
                  </h3>
                  <p className="text-sm text-dark-400 leading-relaxed max-w-[220px] mx-auto">
                    <EditableText path={`processSteps.${i}.description`} multiline>{step.description}</EditableText>
                  </p>
                </motion.div>
              ))}
            </div>
        </div>
      </section>

      {/* ═══════════════════════════ ОТЗЫВЫ ═══════════════════════════ */}
      <section id="reviews" className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-500/[0.02] to-transparent" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />

        <div className="container-custom mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6"
            >
              <Star className="w-4 h-4 text-primary-500" />
              <span className="text-sm font-semibold text-primary-400 uppercase tracking-wider">Отзывы</span>
            </motion.div>
            <h2 className="text-4xl md:text-6xl font-black mb-6">
              Что говорят <span className="gradient-text-fire">клиенты</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cReviews.map((review: any, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <div className="glass-card p-8 h-full flex flex-col hover:border-primary-500/20 hover:shadow-lg hover:shadow-primary-500/5 transition-all duration-500 relative overflow-hidden">
                  {/* Subtle gradient on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                  <div className="relative">
                    {/* Stars */}
                    <div className="flex gap-1 mb-5">
                      {Array.from({ length: review.rating }).map((_, j) => (
                        <motion.div
                          key={j}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.3 + j * 0.05 }}
                        >
                          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                        </motion.div>
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="text-sm text-dark-300 leading-relaxed mb-8 flex-grow">
                      &ldquo;<EditableText path={`reviews.${i}.text`} multiline>{review.text}</EditableText>&rdquo;
                    </p>

                    {/* Author */}
                    <div className="flex items-center justify-between pt-5 border-t border-white/5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-red/10 flex items-center justify-center text-sm font-bold text-primary-400">
                          {review.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-semibold text-sm"><EditableText path={`reviews.${i}.name`}>{review.name}</EditableText></div>
                          <div className="text-xs text-dark-500"><EditableText path={`reviews.${i}.car`}>{review.car}</EditableText></div>
                        </div>
                      </div>
                      <span className="text-xs text-primary-500/60 font-medium px-2 py-1 rounded-md bg-primary-500/5">
                        <EditableText path={`reviews.${i}.service`}>{review.service}</EditableText>
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════ FAQ ═══════════════════════════ */}
      <section id="faq" className="section-padding relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />

        <div className="container-custom mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6"
            >
              <CheckCircle className="w-4 h-4 text-primary-500" />
              <span className="text-sm font-semibold text-primary-400 uppercase tracking-wider">Вопросы</span>
            </motion.div>
            <h2 className="text-4xl md:text-6xl font-black mb-6">
              Частые <span className="gradient-text-fire">вопросы</span>
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {cFaq.map((item: any, i: number) => (
              <FAQItem key={i} q={item.question} a={item.answer} index={i} qPath={`faq.${i}.question`} aPath={`faq.${i}.answer`} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════ КОНТАКТЫ ═══════════════════════════ */}
      <section id="contacts" className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-500/[0.02] to-transparent" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />
        <div className="absolute bottom-0 -right-40 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-[150px]" />

        <div className="container-custom mx-auto relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            {/* Left info */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6"
              >
                <Phone className="w-4 h-4 text-primary-500" />
                <span className="text-sm font-semibold text-primary-400 uppercase tracking-wider">Контакты</span>
              </motion.div>

              <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
                Запишитесь на <span className="gradient-text-fire">бесплатную</span> консультацию
              </h2>
              <p className="text-dark-400 mb-10 leading-relaxed text-lg">
                Оставьте заявку и мы перезвоним в течение 15 минут. Поможем выбрать оптимальный пакет услуг.
              </p>

              <div className="space-y-5 mb-10">
                {['Бесплатная диагностика и консультация', 'Подбор материалов под ваш бюджет', 'Гарантия на все виды работ', 'Фотоотчёт по каждому этапу'].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-4"
                  >
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500/20 to-accent-red/10 flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-4 h-4 text-primary-400" />
                    </div>
                    <span className="text-dark-300">{item}</span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="glass-card p-6 flex items-center gap-5 hover:border-primary-500/30 transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-accent-red flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary-500/30">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-xs text-dark-500 mb-1 font-medium">Или позвоните нам напрямую</div>
                  <a href="tel:+78612560610" onClick={() => reachGoal('phone_click')} className="text-xl font-black text-white hover:text-primary-400 transition-colors">+7 (861) 256-06-10</a>
                </div>
              </motion.div>
            </motion.div>

            {/* Right form */}
            <motion.div
              initial={{ opacity: 0, x: 60, scale: 0.95 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-br from-primary-500/20 via-transparent to-accent-red/10 rounded-3xl blur-xl" />
                <div className="relative glass-card p-8 md:p-10 rounded-2xl border-primary-500/10">
                  <h3 className="text-xl font-bold mb-2">Оставить заявку</h3>
                  <p className="text-sm text-dark-500 mb-6">Заполните форму и мы свяжемся с вами</p>
                  <ContactForm />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════ КАРТА ═══════════════════════════ */}
      <section className="relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />
        <div className="h-[400px] bg-dark-900 relative overflow-hidden">
          <iframe
            src="https://yandex.ru/map-widget/v1/?ll=38.948414%2C45.062449&z=17&l=map&pt=38.948414%2C45.062449%2Cpm2rdm"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
          />
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-dark-950 via-transparent to-dark-950/50" />
        </div>
      </section>
    </InlineEditProvider>
  )
}

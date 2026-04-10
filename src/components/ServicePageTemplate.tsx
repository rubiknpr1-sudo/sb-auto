'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ArrowRight, ChevronDown, Flame } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import AnimatedSection from './AnimatedSection'
import ContactForm from './ContactForm'
import ParticlesBackground from './ParticlesBackground'
import Link from 'next/link'

interface PriceItem {
  name: string
  price: string
  note?: string
}

interface ProcessStep {
  step: number
  title: string
  description: string
}

interface ServicePageProps {
  title: string
  subtitle: string
  description: string
  icon: LucideIcon
  heroGradient: string
  features: string[]
  advantages: { title: string; description: string; icon: LucideIcon }[]
  prices: PriceItem[]
  process: ProcessStep[]
  faq: { question: string; answer: string }[]
}

export default function ServicePageTemplate({
  title,
  subtitle,
  description,
  icon: Icon,
  heroGradient,
  features,
  advantages,
  prices,
  process,
  faq,
}: ServicePageProps) {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden">
        <ParticlesBackground />
        <div className={`absolute inset-0 ${heroGradient} opacity-20`} />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-950/50 via-transparent to-dark-950" />

        <div className="container-custom mx-auto section-padding relative z-10 pt-32">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.5, type: 'spring' }}
              className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-red/10 border border-primary-500/20 flex items-center justify-center mb-6"
            >
              <Icon className="w-8 h-8 text-primary-400" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-primary-400 font-semibold text-sm uppercase tracking-wider mb-4"
            >
              {subtitle}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-4xl md:text-6xl font-black mb-6 leading-tight"
            >
              {title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-dark-400 leading-relaxed mb-8 max-w-2xl"
            >
              {description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <a href="#prices" className="btn-primary flex items-center gap-2">
                <Flame className="w-4 h-4" />
                Узнать цены
              </a>
              <a href="#form" className="btn-outline">
                Записаться
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />
        <div className="container-custom mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -3 }}
                className="flex items-center gap-3 p-5 glass rounded-xl hover:border-primary-500/20 transition-all duration-500"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500/20 to-accent-red/10 flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-primary-400" />
                </div>
                <span className="text-sm text-dark-300 font-medium">{feature}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-500/[0.02] to-transparent" />
        <div className="container-custom mx-auto relative">
          <AnimatedSection className="text-center mb-16">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6"
            >
              <span className="text-sm font-semibold text-primary-400 uppercase tracking-wider">Преимущества</span>
            </motion.div>
            <h2 className="text-3xl md:text-5xl font-black mb-4">Почему <span className="gradient-text-fire">выбирают нас</span></h2>
            <p className="text-dark-400 max-w-2xl mx-auto">Профессиональный подход и гарантия качества на каждом этапе</p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {advantages.map((adv, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: 'spring', damping: 15 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <div className="glass-card p-8 h-full hover:border-primary-500/20 hover:shadow-lg hover:shadow-primary-500/5 transition-all duration-500">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500/15 to-accent-red/10 flex items-center justify-center mb-5">
                    <adv.icon className="w-6 h-6 text-primary-400" />
                  </div>
                  <h3 className="text-lg font-bold mb-3 group-hover:text-primary-400 transition-colors">{adv.title}</h3>
                  <p className="text-sm text-dark-400 leading-relaxed">{adv.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding">
        <div className="container-custom mx-auto">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-4">Как мы <span className="gradient-text-fire">работаем</span></h2>
            <p className="text-dark-400 max-w-2xl mx-auto">Прозрачный процесс от записи до результата</p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
              {process.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="text-center group relative"
                >
                  {/* Arrow between steps (desktop only) */}
                  {i < process.length - 1 && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + i * 0.2, duration: 0.5 }}
                      className="hidden lg:flex absolute top-[34px] -right-3 z-10 text-primary-500/40"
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
                    transition={{ delay: 0.1 + i * 0.15, type: 'spring', damping: 12 }}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-red text-white text-sm font-black flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary-500/30"
                  >
                    {step.step}
                  </motion.div>

                  {/* Icon block */}
                  <motion.div
                    whileHover={{ scale: 1.08 }}
                    transition={{ type: 'spring', damping: 15 }}
                    className="relative mx-auto mb-5"
                  >
                    <div className="absolute -inset-3 bg-gradient-to-br from-primary-500/20 to-accent-red/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-700" />
                    <div className="w-[64px] h-[64px] rounded-2xl bg-gradient-to-br from-primary-500/15 to-accent-red/10 border border-primary-500/20 flex items-center justify-center mx-auto group-hover:border-primary-500/50 transition-all duration-500">
                      <span className="text-primary-400 font-black text-xl">{step.step}</span>
                    </div>
                  </motion.div>

                  <h3 className="text-lg font-bold mb-2 group-hover:text-primary-400 transition-colors">{step.title}</h3>
                  <p className="text-sm text-dark-400 leading-relaxed max-w-[220px] mx-auto">{step.description}</p>
                </motion.div>
              ))}
            </div>
        </div>
      </section>

      {/* Prices */}
      <section id="prices" className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-500/[0.02] to-transparent" />
        <div className="container-custom mx-auto relative">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-4">Стоимость <span className="gradient-text-fire">услуг</span></h2>
            <p className="text-dark-400 max-w-2xl mx-auto">Точная стоимость зависит от марки автомобиля и объёма работ</p>
          </AnimatedSection>

          <AnimatedSection>
            <div className="max-w-3xl mx-auto">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-br from-primary-500/10 via-transparent to-accent-red/5 rounded-3xl blur-xl" />
                <div className="relative glass-card overflow-hidden border-primary-500/10">
                  <div className="p-2">
                    {prices.map((item, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 }}
                        className={`flex items-center justify-between p-5 rounded-xl transition-colors hover:bg-white/5 ${
                          i !== prices.length - 1 ? 'border-b border-white/5' : ''
                        }`}
                      >
                        <div>
                          <span className="font-semibold text-white">{item.name}</span>
                          {item.note && (
                            <span className="block text-xs text-dark-500 mt-1">{item.note}</span>
                          )}
                        </div>
                        <span className="text-primary-400 font-black text-lg whitespace-nowrap ml-4">{item.price}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding">
        <div className="container-custom mx-auto">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-4">Частые <span className="gradient-text-fire">вопросы</span></h2>
          </AnimatedSection>

          <div className="max-w-3xl mx-auto space-y-4">
            {faq.map((item, i) => (
              <FAQItem key={i} question={item.question} answer={item.answer} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Form */}
      <section id="form" className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-500/[0.02] to-transparent" />
        <div className="absolute bottom-0 -right-40 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-[150px]" />

        <div className="container-custom mx-auto relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 className="text-3xl md:text-5xl font-black mb-6">
                Запишитесь на <span className="gradient-text-fire">{title.toLowerCase()}</span>
              </h2>
              <p className="text-dark-400 mb-8 leading-relaxed text-lg">
                Оставьте заявку и мы свяжемся с вами в течение 15 минут для уточнения деталей и записи на удобное время.
              </p>
              <div className="space-y-4">
                {['Бесплатная консультация', 'Ответ в течение 15 минут', 'Гарантия на все работы'].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary-500/20 to-accent-red/10 flex items-center justify-center flex-shrink-0">
                      <div className="w-2 h-2 rounded-full bg-primary-400" />
                    </div>
                    <span className="text-dark-300">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60, scale: 0.95 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-br from-primary-500/15 via-transparent to-accent-red/10 rounded-3xl blur-xl" />
                <div className="relative glass-card p-8 border-primary-500/10">
                  <h3 className="text-xl font-bold mb-6">Оставить заявку</h3>
                  <ContactForm selectedService={title} />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Other services */}
      <section className="section-padding">
        <div className="container-custom mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-2xl font-bold mb-8">Другие услуги</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                { name: 'Оклейка', href: '/services/oklejka' },
                { name: 'Полировка', href: '/services/polirovka' },
                { name: 'Химчистка', href: '/services/himchistka' },
                { name: 'Шумоизоляция', href: '/services/shumoizolyaciya' },
              ]
                .filter((s) => s.name.toLowerCase() !== title.toLowerCase())
                .map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    className="px-6 py-3 glass rounded-xl text-sm font-medium text-dark-400 hover:text-primary-400 hover:border-primary-500/30 hover:bg-primary-500/5 transition-all duration-300 flex items-center gap-2"
                  >
                    {service.name}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                ))}
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}

function FAQItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
    >
      <div className="glass-card overflow-hidden hover:border-primary-500/20 transition-all duration-500">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
        >
          <div className="flex items-center gap-4">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold transition-all duration-300 ${isOpen ? 'bg-primary-500 text-white' : 'bg-primary-500/10 text-primary-400'}`}>
              {index + 1}
            </div>
            <span className="font-medium pr-4">{question}</span>
          </div>
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown className="w-5 h-5 text-primary-400 flex-shrink-0" />
          </motion.div>
        </button>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="px-6 pb-6 pl-[72px]">
                <p className="text-sm text-dark-400 leading-relaxed">{answer}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

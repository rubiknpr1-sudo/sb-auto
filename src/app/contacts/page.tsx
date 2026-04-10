'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Clock, Send, MessageCircle } from 'lucide-react'
import AnimatedSection from '@/components/AnimatedSection'
import ContactForm from '@/components/ContactForm'
import ParticlesBackground from '@/components/ParticlesBackground'
import { reachGoal } from '@/lib/metrika'

export default function ContactsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden">
        <ParticlesBackground />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-dark-950 to-dark-950" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-transparent to-transparent" />

        <div className="container-custom mx-auto section-padding relative z-10 pt-32">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Свяжитесь <span className="gradient-text">с нами</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-dark-400 max-w-2xl"
          >
            Запишитесь на услугу или получите бесплатную консультацию.
            Мы ответим в течение 15 минут.
          </motion.p>
        </div>
      </section>

      {/* Contact info + Form */}
      <section className="section-padding !pt-0">
        <div className="container-custom mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact info */}
            <div className="lg:col-span-2 space-y-6">
              <AnimatedSection direction="left">
                <div className="glass-card p-6 space-y-6">
                  <h2 className="text-xl font-semibold">Контактная информация</h2>

                  <div className="space-y-5">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                        <Phone className="w-5 h-5 text-primary-400" />
                      </div>
                      <div>
                        <div className="text-xs text-dark-600 mb-1">Телефон</div>
                        <a href="tel:+78612560610" onClick={() => reachGoal('phone_click')} className="text-lg font-semibold hover:text-primary-400 transition-colors">
                          +7 (861) 256-06-10
                        </a>
                        <a href="tel:+79284348787" onClick={() => reachGoal('phone_click')} className="block text-sm text-dark-400 hover:text-primary-400 transition-colors mt-1">
                          +7 (928) 434-87-87
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-primary-400" />
                      </div>
                      <div>
                        <div className="text-xs text-dark-600 mb-1">Адрес</div>
                        <p className="font-medium">г. Краснодар</p>
                        <p className="text-sm text-dark-500">ул. Совхозная, 12</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                        <Clock className="w-5 h-5 text-primary-400" />
                      </div>
                      <div>
                        <div className="text-xs text-dark-600 mb-1">Режим работы</div>
                        <p className="font-medium">Пн–Вс: 9:00 — 20:30</p>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>

              <AnimatedSection direction="left" delay={0.1}>
                <div className="glass-card p-6">
                  <h3 className="text-lg font-semibold mb-4">Мессенджеры</h3>
                  <div className="space-y-3">
                    <a
                      href="https://t.me/sbauto23"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => reachGoal('telegram_click')}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                        <Send className="w-5 h-5 text-blue-400" />
                      </div>
                      <div>
                        <div className="font-medium text-sm group-hover:text-primary-400 transition-colors">Telegram</div>
                        <div className="text-xs text-dark-600">@sbauto23</div>
                      </div>
                    </a>
                    <a
                      href="https://wa.me/79284348787"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => reachGoal('whatsapp_click')}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
                        <MessageCircle className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <div className="font-medium text-sm group-hover:text-primary-400 transition-colors">WhatsApp</div>
                        <div className="text-xs text-dark-600">+7 (928) 434-87-87</div>
                      </div>
                    </a>
                    <a
                      href="https://vk.com/sb_auto_krd"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-blue-600/10 flex items-center justify-center">
                        <svg className="w-5 h-5 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M21.547 7H16.86c-.115 0-.229.049-.318.134a8.71 8.71 0 0 0-1.46 2.027c-.576 1.15-.942 1.893-1.216 2.292-.274.398-.47.492-.47.398 0-.093-.001-.398 0-1.287.003-.89.007-1.252.007-1.572 0-.32.006-.784-.095-1.072s-.244-.495-.451-.597c-.208-.102-.748-.168-1.183-.18-.542-.014-1.14 0-1.14 0s-.422.015-.668.196c-.246.18-.239.51-.239.51s.048 1.673.048 2.092c0 .42-.068 2.156-.332 2.451-.264.295-.44.062-.972-.757-.531-.82-1.142-2.094-1.142-2.094a.34.34 0 0 0-.302-.195H4.055s-.44-.008-.587.196c-.147.203-.013.5-.013.5s2.097 4.354 4.476 6.531C10.31 17.25 12.788 17 12.788 17h1.167s.29.033.442-.165c.152-.198.147-.55.147-.55s-.02-1.628.733-1.868c.752-.24 1.72 1.6 2.741 2.31.771.536 1.362.418 1.362.418l2.545-.035s1.33-.082.699-1.124c-.051-.085-.365-.76-1.88-2.15-1.586-1.456-1.373-1.22.536-3.737 1.163-1.533 1.629-2.47 1.483-2.87-.147-.398-1.036-.296-1.036-.296z"/>
                        </svg>
                      </div>
                      <div>
                        <div className="font-medium text-sm group-hover:text-primary-400 transition-colors">ВКонтакте</div>
                        <div className="text-xs text-dark-600">СБ-Авто</div>
                      </div>
                    </a>
                  </div>
                </div>
              </AnimatedSection>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <AnimatedSection direction="right">
                <div className="glass-card p-8 md:p-10">
                  <h2 className="text-2xl font-bold mb-2">Записаться на услугу</h2>
                  <p className="text-sm text-dark-500 mb-8">Заполните форму и мы свяжемся с вами для уточнения деталей</p>
                  <ContactForm />
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="h-[450px] relative overflow-hidden">
        <iframe
          src="https://yandex.ru/map-widget/v1/?ll=38.948414%2C45.062449&z=17&l=map&pt=38.948414%2C45.062449%2Cpm2rdm"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
        />
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-dark-950 via-transparent to-dark-950/50" />
      </section>
    </>
  )
}

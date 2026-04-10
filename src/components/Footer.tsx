'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { MapPin, Phone, Clock, Send } from 'lucide-react'
import Image from 'next/image'
import { reachGoal } from '@/lib/metrika'

export default function Footer() {
  return (
    <footer className="relative bg-dark-950 border-t border-white/[0.06]">
      {/* Top glow line */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

      <div className="container-custom mx-auto section-padding !py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <Image src="/logo.png" alt="СБ-Авто" width={64} height={64} className="w-16 h-16 object-contain drop-shadow-lg brightness-[1.5]" />
              <div>
                <span className="text-xl font-black tracking-tight">СБ-Авто</span>
                <span className="block text-[10px] text-dark-500 uppercase tracking-[0.25em] font-medium">Студия детейлинга</span>
              </div>
            </Link>
            <p className="text-sm text-dark-400 leading-relaxed">
              Профессиональный автодетейлинг в Краснодаре. Защищаем и преображаем ваш автомобиль с 2020 года.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-dark-300 mb-6">Услуги</h3>
            <ul className="space-y-3">
              {[
                { name: 'Оклейка плёнкой', href: '/services/oklejka' },
                { name: 'Полировка кузова', href: '/services/polirovka' },
                { name: 'Химчистка салона', href: '/services/himchistka' },
                { name: 'Шумоизоляция', href: '/services/shumoizolyaciya' },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-dark-400 hover:text-primary-400 transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-500/40 group-hover:bg-primary-500 transition-colors" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-dark-300 mb-6">Контакты</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-primary-500" />
                </div>
                <span className="text-sm text-dark-400">г. Краснодар, ул. Совхозная, 12</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-primary-500" />
                </div>
                <div className="space-y-1">
                  <a href="tel:+78612560610" onClick={() => reachGoal('phone_click')} className="block text-sm text-dark-400 hover:text-primary-400 transition-colors font-semibold">
                    +7 (861) 256-06-10
                  </a>
                  <a href="tel:+79284348787" onClick={() => reachGoal('phone_click')} className="block text-sm text-dark-400 hover:text-primary-400 transition-colors font-semibold">
                    +7 (928) 434-87-87
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Clock className="w-4 h-4 text-primary-500" />
                </div>
                <div className="text-sm text-dark-400">
                  <div>Пн–Вс: 9:00 — 20:30</div>
                </div>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-dark-300 mb-6">Мы в соцсетях</h3>
            <div className="flex gap-3">
              <motion.a
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.95 }}
                href="https://t.me/sbauto23"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => reachGoal('telegram_click')}
                className="w-11 h-11 glass rounded-xl flex items-center justify-center text-dark-400 hover:text-blue-400 hover:border-blue-500/30 hover:bg-blue-500/5 transition-all duration-300"
              >
                <Send className="w-4.5 h-4.5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.95 }}
                href="https://vk.com/sb_auto_krd"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 glass rounded-xl flex items-center justify-center text-dark-400 hover:text-blue-500 hover:border-blue-500/30 hover:bg-blue-500/5 transition-all duration-300"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21.547 7H16.86c-.115 0-.229.049-.318.134a8.71 8.71 0 0 0-1.46 2.027c-.576 1.15-.942 1.893-1.216 2.292-.274.398-.47.492-.47.398 0-.093-.001-.398 0-1.287.003-.89.007-1.252.007-1.572 0-.32.006-.784-.095-1.072s-.244-.495-.451-.597c-.208-.102-.748-.168-1.183-.18-.542-.014-1.14 0-1.14 0s-.422.015-.668.196c-.246.18-.239.51-.239.51s.048 1.673.048 2.092c0 .42-.068 2.156-.332 2.451-.264.295-.44.062-.972-.757-.531-.82-1.142-2.094-1.142-2.094a.34.34 0 0 0-.302-.195H4.055s-.44-.008-.587.196c-.147.203-.013.5-.013.5s2.097 4.354 4.476 6.531C10.31 17.25 12.788 17 12.788 17h1.167s.29.033.442-.165c.152-.198.147-.55.147-.55s-.02-1.628.733-1.868c.752-.24 1.72 1.6 2.741 2.31.771.536 1.362.418 1.362.418l2.545-.035s1.33-.082.699-1.124c-.051-.085-.365-.76-1.88-2.15-1.586-1.456-1.373-1.22.536-3.737 1.163-1.533 1.629-2.47 1.483-2.87-.147-.398-1.036-.296-1.036-.296z"/>
                </svg>
              </motion.a>
            </div>
            <div className="mt-6">
              <Link href="/#contacts" className="btn-primary !px-6 !py-2.5 text-sm inline-flex items-center gap-2">
                Записаться
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/[0.06] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-dark-500">
            &copy; {new Date().getFullYear()} СБ-Авто. Все права защищены.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6">
            <Link href="/privacy" className="text-xs text-dark-500 hover:text-primary-400 transition-colors">
              Политика конфиденциальности
            </Link>
            <Link href="/consent" className="text-xs text-dark-500 hover:text-primary-400 transition-colors">
              Согласие на обработку персональных данных
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

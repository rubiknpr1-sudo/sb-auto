'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface ServiceCardProps {
  title: string
  description: string
  href: string
  icon: LucideIcon
  features: string[]
  priceFrom: string
  index: number
  gradient: string
}

export default function ServiceCard({
  title,
  description,
  href,
  icon: Icon,
  features,
  priceFrom,
  index,
  gradient,
}: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
    >
      <Link href={href} className="group block h-full">
        <div className="relative h-full glass-card p-8 overflow-hidden transition-all duration-500 group-hover:bg-white/10 group-hover:border-white/20 group-hover:shadow-2xl group-hover:shadow-primary-500/10 group-hover:-translate-y-2">
          {/* Background gradient on hover */}
          <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 ${gradient}`} />

          {/* Content */}
          <div className="relative z-10">
            {/* Icon */}
            <div className="w-14 h-14 rounded-2xl bg-primary-500/10 flex items-center justify-center mb-6 group-hover:bg-primary-500/20 transition-colors duration-500">
              <Icon className="w-7 h-7 text-primary-400 group-hover:text-primary-300 transition-colors" />
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold mb-3 group-hover:text-primary-300 transition-colors duration-300">
              {title}
            </h3>

            {/* Description */}
            <p className="text-sm text-dark-500 mb-6 leading-relaxed">
              {description}
            </p>

            {/* Features */}
            <ul className="space-y-2 mb-6">
              {features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-dark-400">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-500 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>

            {/* Price & CTA */}
            <div className="flex items-center justify-between pt-4 border-t border-white/5">
              <div>
                <span className="text-xs text-dark-600 uppercase tracking-wider">от</span>
                <span className="text-lg font-bold text-primary-400 ml-1">{priceFrom}</span>
              </div>
              <div className="flex items-center gap-1 text-sm text-dark-500 group-hover:text-primary-400 transition-colors">
                Подробнее
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </div>
            </div>
          </div>

          {/* Decorative corner */}
          <div className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-primary-500/10 to-transparent" />
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

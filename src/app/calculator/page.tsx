'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Volume2, Check, ShoppingCart, ArrowRight, Sparkles, RotateCcw, Info } from 'lucide-react'
import Link from 'next/link'
import ParticlesBackground from '@/components/ParticlesBackground'

/* ────────── Types ────────── */
interface Zone {
  id: string
  name: string
  price: string
  description: string
}

/* ────────── Default zones (fallback) ────────── */
const defaultZones: Zone[] = [
  { id: 'hood', name: 'Капот', price: '5 000', description: 'Снижение вибраций и шума двигателя' },
  { id: 'roof', name: 'Крыша', price: '7 000', description: 'Устранение шума дождя и ветра' },
  { id: 'frontDoors', name: 'Передние двери (2 шт)', price: '8 000', description: 'Улучшение звукоизоляции и звучания аудиосистемы' },
  { id: 'rearDoors', name: 'Задние двери (2 шт)', price: '8 000', description: 'Звукоизоляция задних пассажиров' },
  { id: 'trunk', name: 'Багажник', price: '6 000', description: 'Снижение дорожного шума из багажного отсека' },
  { id: 'floor', name: 'Пол', price: '10 000', description: 'Комплексное снижение дорожного шума и вибраций' },
  { id: 'arches', name: 'Арки колёс (4 шт)', price: '6 000', description: 'Снижение шума от покрышек и дорожного покрытия' },
  { id: 'full', name: 'Весь автомобиль', price: '45 000', description: 'Полная шумоизоляция всех зон — максимальный эффект' },
]

/* ────────── Parse price to number ────────── */
function priceToNumber(price: string): number {
  return parseInt(price.replace(/\s/g, ''), 10) || 0
}

function formatPrice(num: number): string {
  return num.toLocaleString('ru-RU')
}

/* ────────── Car Top-Down SVG ────────── */
function CarTopView({ selectedZones, onToggleZone, zones }: {
  selectedZones: Set<string>
  onToggleZone: (id: string) => void
  zones: Zone[]
}) {
  const isFullSelected = selectedZones.has('full')

  const getZoneStyle = (id: string) => {
    const isSelected = selectedZones.has(id) || (isFullSelected && id !== 'full')
    return {
      fill: isSelected ? 'rgba(249, 115, 22, 0.4)' : 'rgba(255, 255, 255, 0.04)',
      stroke: isSelected ? '#f97316' : 'rgba(255, 255, 255, 0.15)',
      strokeWidth: isSelected ? 2 : 1,
      cursor: 'pointer',
      transition: 'all 0.3s ease',
    }
  }

  return (
    <svg viewBox="0 0 300 600" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-[280px] mx-auto">
      {/* Car outline */}
      <path
        d="M 70,80
           C 70,40 90,20 150,15
           C 210,20 230,40 230,80
           L 240,180
           L 245,280
           L 245,380
           L 240,480
           L 230,530
           C 230,570 210,588 150,592
           C 90,588 70,570 70,530
           L 60,480
           L 55,380
           L 55,280
           L 60,180
           Z"
        fill="rgba(255,255,255,0.02)"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="2"
      />

      {/* ── Clickable Zones ── */}

      {/* Hood */}
      <path
        d="M 80,85
           C 80,50 100,30 150,25
           C 200,30 220,50 220,85
           L 225,165
           L 75,165
           Z"
        {...getZoneStyle('hood')}
        onClick={() => onToggleZone('hood')}
      />
      <text x="150" y="110" textAnchor="middle" fill="white" fontSize="11" fontWeight="600" className="pointer-events-none select-none">Капот</text>
      {(selectedZones.has('hood') || isFullSelected) && (
        <text x="150" y="130" textAnchor="middle" fill="#f97316" fontSize="10" fontWeight="700" className="pointer-events-none select-none">
          {zones.find(z => z.id === 'hood')?.price} ₽
        </text>
      )}

      {/* Windshield (non-clickable, decorative) */}
      <path
        d="M 85,168
           L 215,168
           L 205,205
           L 95,205
           Z"
        fill="rgba(100,180,255,0.15)"
        stroke="rgba(100,180,255,0.3)"
        strokeWidth="1"
      />
      <text x="150" y="192" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="8" className="pointer-events-none select-none">Лобовое</text>

      {/* Roof */}
      <path
        d="M 95,210
           L 205,210
           L 210,380
           L 90,380
           Z"
        {...getZoneStyle('roof')}
        onClick={() => onToggleZone('roof')}
      />
      <text x="150" y="290" textAnchor="middle" fill="white" fontSize="12" fontWeight="600" className="pointer-events-none select-none">Крыша</text>
      {(selectedZones.has('roof') || isFullSelected) && (
        <text x="150" y="310" textAnchor="middle" fill="#f97316" fontSize="10" fontWeight="700" className="pointer-events-none select-none">
          {zones.find(z => z.id === 'roof')?.price} ₽
        </text>
      )}

      {/* Rear window (decorative) */}
      <path
        d="M 95,385
           L 205,385
           L 215,415
           L 85,415
           Z"
        fill="rgba(100,180,255,0.15)"
        stroke="rgba(100,180,255,0.3)"
        strokeWidth="1"
      />
      <text x="150" y="405" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="8" className="pointer-events-none select-none">Заднее</text>

      {/* Trunk */}
      <path
        d="M 80,420
           L 220,420
           L 225,500
           C 225,540 205,558 150,562
           C 95,558 75,540 75,500
           Z"
        {...getZoneStyle('trunk')}
        onClick={() => onToggleZone('trunk')}
      />
      <text x="150" y="480" textAnchor="middle" fill="white" fontSize="11" fontWeight="600" className="pointer-events-none select-none">Багажник</text>
      {(selectedZones.has('trunk') || isFullSelected) && (
        <text x="150" y="500" textAnchor="middle" fill="#f97316" fontSize="10" fontWeight="700" className="pointer-events-none select-none">
          {zones.find(z => z.id === 'trunk')?.price} ₽
        </text>
      )}

      {/* Front doors - left */}
      <path
        d="M 50,175
           L 72,175
           L 72,295
           L 50,295
           Z"
        {...getZoneStyle('frontDoors')}
        onClick={() => onToggleZone('frontDoors')}
        rx="4"
      />
      {/* Front doors - right */}
      <path
        d="M 228,175
           L 250,175
           L 250,295
           L 228,295
           Z"
        {...getZoneStyle('frontDoors')}
        onClick={() => onToggleZone('frontDoors')}
        rx="4"
      />
      {/* Front door labels */}
      <text x="35" y="240" textAnchor="middle" fill="white" fontSize="7" fontWeight="600" className="pointer-events-none select-none" transform="rotate(-90 35 240)">Перед. дверь</text>
      <text x="265" y="240" textAnchor="middle" fill="white" fontSize="7" fontWeight="600" className="pointer-events-none select-none" transform="rotate(90 265 240)">Перед. дверь</text>

      {/* Rear doors - left */}
      <path
        d="M 50,300
           L 72,300
           L 72,415
           L 50,415
           Z"
        {...getZoneStyle('rearDoors')}
        onClick={() => onToggleZone('rearDoors')}
        rx="4"
      />
      {/* Rear doors - right */}
      <path
        d="M 228,300
           L 250,300
           L 250,415
           L 228,415
           Z"
        {...getZoneStyle('rearDoors')}
        onClick={() => onToggleZone('rearDoors')}
        rx="4"
      />
      {/* Rear door labels */}
      <text x="35" y="360" textAnchor="middle" fill="white" fontSize="7" fontWeight="600" className="pointer-events-none select-none" transform="rotate(-90 35 360)">Задн. дверь</text>
      <text x="265" y="360" textAnchor="middle" fill="white" fontSize="7" fontWeight="600" className="pointer-events-none select-none" transform="rotate(90 265 360)">Задн. дверь</text>

      {/* Wheel arches */}
      {/* Front left */}
      <circle cx="55" cy="165" r="18" {...getZoneStyle('arches')} onClick={() => onToggleZone('arches')} />
      {/* Front right */}
      <circle cx="245" cy="165" r="18" {...getZoneStyle('arches')} onClick={() => onToggleZone('arches')} />
      {/* Rear left */}
      <circle cx="55" cy="430" r="18" {...getZoneStyle('arches')} onClick={() => onToggleZone('arches')} />
      {/* Rear right */}
      <circle cx="245" cy="430" r="18" {...getZoneStyle('arches')} onClick={() => onToggleZone('arches')} />

      {/* Wheel arch inner circles (tire) */}
      <circle cx="55" cy="165" r="12" fill="#111" stroke="#333" strokeWidth="1" className="pointer-events-none" />
      <circle cx="245" cy="165" r="12" fill="#111" stroke="#333" strokeWidth="1" className="pointer-events-none" />
      <circle cx="55" cy="430" r="12" fill="#111" stroke="#333" strokeWidth="1" className="pointer-events-none" />
      <circle cx="245" cy="430" r="12" fill="#111" stroke="#333" strokeWidth="1" className="pointer-events-none" />

      {/* Headlights */}
      <ellipse cx="95" cy="30" rx="15" ry="8" fill="#FEF3C7" opacity="0.4" />
      <ellipse cx="205" cy="30" rx="15" ry="8" fill="#FEF3C7" opacity="0.4" />

      {/* Taillights */}
      <ellipse cx="95" cy="570" rx="15" ry="6" fill="#EF4444" opacity="0.4" />
      <ellipse cx="205" cy="570" rx="15" ry="6" fill="#EF4444" opacity="0.4" />

      {/* Side mirrors */}
      <ellipse cx="42" cy="190" rx="8" ry="5" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
      <ellipse cx="258" cy="190" rx="8" ry="5" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
    </svg>
  )
}

/* ────────── Main Page ────────── */
export default function CalculatorPage() {
  const [zones, setZones] = useState<Zone[]>(defaultZones)
  const [selectedZones, setSelectedZones] = useState<Set<string>>(new Set())
  const [hoveredZone, setHoveredZone] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/content')
      .then((r) => r.json())
      .then((data) => {
        if (data.soundInsulation?.zones) {
          setZones(data.soundInsulation.zones)
        }
      })
      .catch(() => {})
  }, [])

  const toggleZone = (id: string) => {
    setSelectedZones((prev) => {
      const next = new Set(prev)
      if (id === 'full') {
        // Toggle full car — deselect all individual zones
        if (next.has('full')) {
          next.delete('full')
        } else {
          next.clear()
          next.add('full')
        }
      } else {
        // Toggle individual zone — remove "full" if active
        next.delete('full')
        if (next.has(id)) {
          next.delete(id)
        } else {
          next.add(id)
        }
      }
      return next
    })
  }

  const resetSelection = () => setSelectedZones(new Set())

  const totalPrice = (() => {
    if (selectedZones.has('full')) {
      const fullZone = zones.find((z) => z.id === 'full')
      return priceToNumber(fullZone?.price || '0')
    }
    let total = 0
    selectedZones.forEach((id) => {
      const zone = zones.find((z) => z.id === id)
      if (zone) total += priceToNumber(zone.price)
    })
    return total
  })()

  const individualZones = zones.filter((z) => z.id !== 'full')
  const fullZone = zones.find((z) => z.id === 'full')

  return (
    <>
      <section className="relative min-h-screen overflow-hidden pt-20">
        <ParticlesBackground />
        <div className="absolute inset-0 bg-gradient-to-br from-orange-900/10 via-dark-950 to-dark-950" />

        <div className="container-custom mx-auto section-padding relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6"
            >
              <Volume2 className="w-4 h-4 text-primary-500" />
              <span className="text-sm font-semibold text-primary-400 uppercase tracking-wider">Калькулятор</span>
            </motion.div>
            <h1 className="text-4xl md:text-6xl font-black mb-4">
              Калькулятор <span className="gradient-text-fire">шумоизоляции</span>
            </h1>
            <p className="text-dark-400 max-w-2xl mx-auto text-lg">
              Выберите зоны на схеме автомобиля и узнайте стоимость. Нажимайте на части кузова для расчёта.
            </p>
          </motion.div>

          {/* Main content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left — Interactive car diagram */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
            >
              <div className="relative glass-card p-8 rounded-2xl">
                {/* Glow */}
                <div className="absolute -inset-2 bg-gradient-to-br from-primary-500/5 to-accent-red/5 rounded-3xl blur-2xl pointer-events-none" />

                <div className="relative">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold flex items-center gap-2">
                      <Volume2 className="w-5 h-5 text-primary-400" />
                      Выберите зоны
                    </h3>
                    {selectedZones.size > 0 && (
                      <motion.button
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        onClick={resetSelection}
                        className="text-xs text-dark-400 hover:text-primary-400 flex items-center gap-1 transition-colors"
                      >
                        <RotateCcw className="w-3 h-3" />
                        Сбросить
                      </motion.button>
                    )}
                  </div>

                  <CarTopView
                    selectedZones={selectedZones}
                    onToggleZone={toggleZone}
                    zones={zones}
                  />

                  <p className="text-xs text-dark-500 text-center mt-4 flex items-center justify-center gap-1">
                    <Info className="w-3 h-3" />
                    Нажимайте на зоны автомобиля для выбора
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right — Zone list + total */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="space-y-6"
            >
              {/* Individual zones */}
              <div className="glass-card p-6 rounded-2xl">
                <h3 className="text-lg font-bold mb-4">Зоны шумоизоляции</h3>
                <div className="space-y-3">
                  {individualZones.map((zone, i) => {
                    const isSelected = selectedZones.has(zone.id) || selectedZones.has('full')
                    return (
                      <motion.button
                        key={zone.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 + i * 0.05 }}
                        onClick={() => toggleZone(zone.id)}
                        onMouseEnter={() => setHoveredZone(zone.id)}
                        onMouseLeave={() => setHoveredZone(null)}
                        className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 text-left ${
                          isSelected
                            ? 'bg-primary-500/10 border-primary-500/30 shadow-lg shadow-primary-500/5'
                            : 'bg-white/[0.02] border-white/[0.06] hover:bg-white/5 hover:border-white/10'
                        }`}
                      >
                        {/* Checkbox */}
                        <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                          isSelected
                            ? 'bg-primary-500 border-primary-500'
                            : 'border-dark-600'
                        }`}>
                          {isSelected && (
                            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                              <Check className="w-3.5 h-3.5 text-white" />
                            </motion.div>
                          )}
                        </div>

                        {/* Info */}
                        <div className="flex-grow min-w-0">
                          <div className="font-semibold text-sm">{zone.name}</div>
                          <div className="text-xs text-dark-500 mt-0.5">{zone.description}</div>
                        </div>

                        {/* Price */}
                        <div className={`text-sm font-bold whitespace-nowrap ${isSelected ? 'text-primary-400' : 'text-dark-400'}`}>
                          {zone.price} ₽
                        </div>
                      </motion.button>
                    )
                  })}
                </div>
              </div>

              {/* Full car option */}
              {fullZone && (
                <motion.button
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                  onClick={() => toggleZone('full')}
                  className={`w-full p-5 rounded-2xl border-2 transition-all duration-500 text-left relative overflow-hidden ${
                    selectedZones.has('full')
                      ? 'border-primary-500 bg-primary-500/10 shadow-xl shadow-primary-500/10'
                      : 'border-dashed border-primary-500/30 hover:border-primary-500/60 hover:bg-primary-500/5'
                  }`}
                >
                  {/* Background gradient */}
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 to-accent-red/5 opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="relative flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-300 ${
                      selectedZones.has('full')
                        ? 'bg-primary-500 shadow-lg shadow-primary-500/30'
                        : 'bg-primary-500/10'
                    }`}>
                      <Sparkles className={`w-4 h-4 ${selectedZones.has('full') ? 'text-white' : 'text-primary-400'}`} />
                    </div>
                    <div className="flex-grow">
                      <div className="font-bold text-base">{fullZone.name}</div>
                      <div className="text-xs text-dark-400 mt-0.5">{fullZone.description}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-black gradient-text-fire">{fullZone.price} ₽</div>
                      <div className="text-[10px] text-green-400 font-semibold">ВЫГОДА</div>
                    </div>
                  </div>
                </motion.button>
              )}

              {/* Total */}
              <AnimatePresence>
                {selectedZones.size > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.95 }}
                    className="glass-card p-6 rounded-2xl border-primary-500/20"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <ShoppingCart className="w-5 h-5 text-primary-400" />
                        <span className="font-bold">Итого</span>
                      </div>
                      <motion.div
                        key={totalPrice}
                        initial={{ scale: 1.2, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-3xl font-black gradient-text-fire"
                      >
                        {formatPrice(totalPrice)} ₽
                      </motion.div>
                    </div>

                    <div className="text-xs text-dark-500 mb-5">
                      Выбрано зон: {selectedZones.has('full') ? 'все' : selectedZones.size}
                      {!selectedZones.has('full') && (() => {
                        const allIndividual = individualZones.reduce((sum, z) => sum + priceToNumber(z.price), 0)
                        const fullPrice = priceToNumber(fullZone?.price || '0')
                        if (totalPrice > fullPrice) {
                          return (
                            <span className="text-green-400 ml-2">
                              — выгоднее &laquo;Весь автомобиль&raquo; за {fullZone?.price} ₽
                            </span>
                          )
                        }
                        return null
                      })()}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <Link href="/#contacts" className="btn-primary flex-1 text-center flex items-center justify-center gap-2">
                        Записаться
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <a href="tel:+79991234567" className="btn-outline flex-1 text-center">
                        Позвонить
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Empty state */}
              {selectedZones.size === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                  className="text-center py-8 text-dark-500"
                >
                  <Volume2 className="w-10 h-10 mx-auto mb-3 text-dark-600" />
                  <p className="text-sm">Нажмите на зоны автомобиля<br />или выберите из списка</p>
                </motion.div>
              )}
            </motion.div>
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-center mt-20"
          >
            <div className="glass-card p-8 rounded-2xl max-w-2xl mx-auto">
              <h3 className="text-xl font-bold mb-3">Точный расчёт после осмотра</h3>
              <p className="text-dark-400 text-sm mb-6">
                Указанные цены — ориентировочные. Точная стоимость зависит от марки автомобиля, выбранных материалов и объёма работ. Запишитесь на бесплатный осмотр!
              </p>
              <Link href="/services/shumoizolyaciya" className="btn-primary inline-flex items-center gap-2">
                Подробнее о шумоизоляции
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}

'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Palette, Sparkles, ArrowRight, Check, Eye } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

/* ────────── Color Palette ────────── */
const colors = [
  { name: 'Оригинал', hex: 'none' },
  { name: 'Белый', hex: '#F0F0F0', textDark: true },
  { name: 'Серебристый', hex: '#A8A8A8', textDark: true },
  { name: 'Серый металлик', hex: '#6B6B6B' },
  { name: 'Чёрный', hex: '#1A1A1A' },
  { name: 'Красный', hex: '#CC0000' },
  { name: 'Бордовый', hex: '#6B0022' },
  { name: 'Оранжевый', hex: '#F97316' },
  { name: 'Жёлтый', hex: '#EAB308', textDark: true },
  { name: 'Тёмно-зелёный', hex: '#166534' },
  { name: 'Голубой', hex: '#3B82F6' },
  { name: 'Синий', hex: '#1E3A8A' },
  { name: 'Тёмно-синий', hex: '#0F172A' },
  { name: 'Фиолетовый', hex: '#6D28D9' },
  { name: 'Коричневый', hex: '#78350F' },
]

/* ────────── Views ────────── */
const views = [
  { id: 'side', label: 'Сбоку', image: '/uploads/visualizer/car-side.jpg' },
  { id: 'front', label: 'Спереди', image: '/uploads/visualizer/car-front.jpg' },
  { id: 'rear', label: 'Сзади', image: '/uploads/visualizer/car-rear.jpg' },
]

/* ────────── Main Page ────────── */
export default function VisualizerPage() {
  const [selectedColor, setSelectedColor] = useState(colors[0])
  const [activeView, setActiveView] = useState(views[0])
  const isOriginal = selectedColor.hex === 'none'

  return (
    <div className="min-h-screen bg-dark-950 pt-24">
      <div className="container-custom mx-auto px-4 md:px-8 pb-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 mb-5"
          >
            <Palette className="w-4 h-4 text-primary-500" />
            <span className="text-sm font-semibold text-primary-400 uppercase tracking-wider">Визуализатор цвета</span>
          </motion.div>
          <h1 className="text-3xl md:text-5xl font-black mb-3">
            Подберите <span className="gradient-text-fire">идеальный цвет</span>
          </h1>
          <p className="text-dark-400 max-w-xl mx-auto">
            Выберите цвет виниловой оклейки и посмотрите, как будет выглядеть ваш автомобиль
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
          {/* ── Car Display ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            {/* Car image with blend overlay */}
            <div className="relative rounded-2xl overflow-hidden bg-dark-900 border border-white/[0.06]">
              {/* Colored glow behind */}
              {!isOriginal && (
                <div
                  className="absolute inset-0 opacity-10 blur-[60px] transition-colors duration-1000"
                  style={{ backgroundColor: selectedColor.hex }}
                />
              )}

              {/* Car photo */}
              <div className="relative aspect-[16/10]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeView.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeView.image}
                      alt={activeView.label}
                      fill
                      className="object-cover"
                      priority
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Color overlay with blend mode */}
                {!isOriginal && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.7 }}
                    className="absolute inset-0 transition-colors duration-700"
                    style={{
                      backgroundColor: selectedColor.hex,
                      mixBlendMode: 'color',
                    }}
                  />
                )}
              </div>

              {/* View selector */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {views.map((view) => (
                  <button
                    key={view.id}
                    onClick={() => setActiveView(view)}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold backdrop-blur-md transition-all duration-300 ${
                      activeView.id === view.id
                        ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                        : 'bg-dark-950/70 text-dark-300 hover:text-white hover:bg-dark-950/90 border border-white/10'
                    }`}
                  >
                    {view.label}
                  </button>
                ))}
              </div>

              {/* Color name badge */}
              <div className="absolute top-4 left-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedColor.name}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-dark-950/80 backdrop-blur-md border border-white/10"
                  >
                    {isOriginal ? (
                      <Eye className="w-4 h-4 text-primary-400" />
                    ) : (
                      <div
                        className="w-4 h-4 rounded-full border border-white/20"
                        style={{ backgroundColor: selectedColor.hex }}
                      />
                    )}
                    <span className="text-sm font-semibold">{selectedColor.name}</span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* ── Right Panel: Color Picker ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            {/* Color palette */}
            <div className="glass-card p-6 rounded-2xl">
              <div className="flex items-center gap-2 mb-5">
                <Palette className="w-5 h-5 text-primary-400" />
                <h3 className="font-bold">Цвет оклейки</h3>
              </div>

              <div className="grid grid-cols-5 gap-2.5">
                {colors.map((color, i) => (
                  <motion.button
                    key={color.name}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + i * 0.02, type: 'spring', damping: 15 }}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSelectedColor(color)}
                    className="group relative flex flex-col items-center gap-1"
                  >
                    <div
                      className={`w-11 h-11 rounded-xl border-2 transition-all duration-300 shadow-md ${
                        selectedColor.name === color.name
                          ? 'border-primary-500 shadow-primary-500/30 ring-2 ring-primary-500/20'
                          : 'border-white/10 hover:border-white/30'
                      }`}
                      style={{
                        backgroundColor: color.hex === 'none' ? 'transparent' : color.hex,
                        backgroundImage: color.hex === 'none'
                          ? 'linear-gradient(135deg, #333 25%, #555 25%, #555 50%, #333 50%, #333 75%, #555 75%)'
                          : undefined,
                        backgroundSize: color.hex === 'none' ? '8px 8px' : undefined,
                      }}
                    >
                      {selectedColor.name === color.name && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-full h-full flex items-center justify-center"
                        >
                          <Check className={`w-5 h-5 drop-shadow-md ${color.textDark ? 'text-dark-900' : 'text-white'}`} />
                        </motion.div>
                      )}
                    </div>
                    <span className="text-[9px] text-dark-500 leading-tight text-center truncate w-full">
                      {color.name}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Selected info */}
            <div className="glass-card p-6 rounded-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedColor.name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    {isOriginal ? (
                      <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                        <Eye className="w-6 h-6 text-dark-400" />
                      </div>
                    ) : (
                      <div
                        className="w-12 h-12 rounded-xl border border-white/10 shadow-lg"
                        style={{ backgroundColor: selectedColor.hex }}
                      />
                    )}
                    <div>
                      <div className="font-bold">{selectedColor.name}</div>
                      <div className="text-xs text-dark-500">
                        {isOriginal ? 'Без оклейки' : `Виниловая плёнка ${selectedColor.hex}`}
                      </div>
                    </div>
                  </div>
                  {!isOriginal && (
                    <p className="text-xs text-dark-400 leading-relaxed">
                      Визуализация приблизительная. Точный оттенок зависит от выбранного материала и типа плёнки (глянец, мат, сатин, хром).
                    </p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* CTA */}
            <div className="space-y-3">
              <Link href="/services/oklejka" className="btn-primary w-full text-center flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4" />
                Оклейка плёнкой
              </Link>
              <Link href="/#contacts" className="btn-outline w-full text-center flex items-center justify-center gap-2">
                Записаться на консультацию
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

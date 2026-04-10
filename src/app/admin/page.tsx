'use client'

import { useState, useEffect, useRef } from 'react'
import { LogIn, Save, Upload, Plus, Trash2, Image as ImageIcon, Settings, FileText, Star, MessageSquare, X, Check, Volume2, Wrench, BarChart3, HelpCircle, Info, Search } from 'lucide-react'
import Image from 'next/image'

interface ServiceData {
  id: string
  title: string
  description: string
  image: string
  priceFrom: string
  features: string[]
}

interface ReviewData {
  name: string
  car: string
  text: string
  rating: number
  service: string
}

interface SoundInsulationZone {
  id: string
  name: string
  price: string
  description: string
}

interface ProcessStep {
  step: number
  title: string
  description: string
}

interface StatItem {
  value: number
  suffix: string
  label: string
}

interface FAQItem {
  question: string
  answer: string
}

interface AboutData {
  title: string
  description: string
  advantages: { title: string; description: string }[]
}

interface SeoPageData {
  title: string
  description: string
}

interface SeoData {
  global: { title: string; description: string; keywords: string; ogImage: string }
  pages: Record<string, SeoPageData>
  yandexMetrika: string
  googleAnalytics: string
  yandexVerification: string
  googleVerification: string
}

interface ContentData {
  hero: { title: string; subtitle: string; description: string; image: string; video: string }
  services: ServiceData[]
  reviews: ReviewData[]
  contacts: { phone: string; address: string; workHours: string; telegram: string; whatsapp: string; vk: string }
  gallery: string[]
  soundInsulation?: { zones: SoundInsulationZone[] }
  processSteps?: ProcessStep[]
  stats?: StatItem[]
  faq?: FAQItem[]
  about?: AboutData
  seo?: SeoData
}

export default function AdminPage() {
  const [token, setToken] = useState('')
  const [password, setPassword] = useState('')
  const [content, setContent] = useState<ContentData | null>(null)
  const [activeTab, setActiveTab] = useState('services')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [loginError, setLoginError] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('sb-admin-token')
    if (saved) {
      setToken(saved)
      loadContent(saved)
    }
  }, [])

  const loadContent = async (t: string) => {
    const res = await fetch('/api/content', { headers: { Authorization: `Bearer ${t}` } })
    if (res.ok) {
      const data = await res.json()
      setContent(data)
    }
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoginError('')
    const res = await fetch('/api/admin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    })
    if (res.ok) {
      const { token: t } = await res.json()
      setToken(t)
      localStorage.setItem('sb-admin-token', t)
      loadContent(t)
    } else {
      setLoginError('Неверный пароль')
    }
  }

  const handleSave = async () => {
    if (!content) return
    setSaving(true)
    const res = await fetch('/api/content', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(content),
    })
    setSaving(false)
    if (res.ok) {
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    }
  }

  const handleLogout = () => {
    setToken('')
    setContent(null)
    localStorage.removeItem('sb-admin-token')
  }

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 pt-24">
        <div className="glass-card p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 overflow-hidden">
              <img src="/logo.png" alt="СБ-Авто" className="w-full h-full object-contain" />
            </div>
            <h1 className="text-2xl font-bold">Админ-панель</h1>
            <p className="text-sm text-dark-500 mt-2">СБ-Авто — Студия детейлинга</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              placeholder="Пароль"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-dark-600 focus:outline-none focus:border-primary-500/50"
            />
            {loginError && <p className="text-red-400 text-sm">{loginError}</p>}
            <button type="submit" className="w-full btn-primary flex items-center justify-center gap-2">
              <LogIn className="w-4 h-4" /> Войти
            </button>
          </form>
        </div>
      </div>
    )
  }

  if (!content) return <div className="min-h-screen flex items-center justify-center pt-24"><div className="text-dark-500">Загрузка...</div></div>

  const tabs = [
    { id: 'hero', name: 'Главная', icon: Settings },
    { id: 'services', name: 'Услуги', icon: FileText },
    { id: 'about', name: 'О нас', icon: Info },
    { id: 'process', name: 'Процесс', icon: Wrench },
    { id: 'stats', name: 'Статистика', icon: BarChart3 },
    { id: 'reviews', name: 'Отзывы', icon: Star },
    { id: 'faq', name: 'FAQ', icon: HelpCircle },
    { id: 'contacts', name: 'Контакты', icon: MessageSquare },
    { id: 'gallery', name: 'Галерея', icon: ImageIcon },
    { id: 'soundInsulation', name: 'Шумоизоляция', icon: Volume2 },
    { id: 'seo', name: 'SEO', icon: Search },
  ]

  return (
    <div className="min-h-screen pt-24 pb-8 px-4">
      <div className="container-custom mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold">Админ-панель</h1>
          <div className="flex items-center gap-3">
            <button onClick={handleSave} disabled={saving} className="btn-primary !px-5 !py-2.5 text-sm flex items-center gap-2">
              {saved ? <><Check className="w-4 h-4" /> Сохранено</> : saving ? 'Сохраняю...' : <><Save className="w-4 h-4" /> Сохранить</>}
            </button>
            <button onClick={handleLogout} className="px-4 py-2.5 text-sm text-dark-500 hover:text-white transition-colors">Выйти</button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                activeTab === tab.id ? 'bg-primary-500/20 text-primary-400 border border-primary-500/30' : 'text-dark-500 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <tab.icon className="w-4 h-4" /> {tab.name}
            </button>
          ))}
        </div>

        {/* Content */}
        {activeTab === 'services' && <ServicesEditor content={content} setContent={setContent} token={token} />}
        {activeTab === 'reviews' && <ReviewsEditor content={content} setContent={setContent} />}
        {activeTab === 'contacts' && <ContactsEditor content={content} setContent={setContent} />}
        {activeTab === 'gallery' && <GalleryEditor content={content} setContent={setContent} token={token} />}
        {activeTab === 'hero' && <HeroEditor content={content} setContent={setContent} token={token} />}
        {activeTab === 'soundInsulation' && <SoundInsulationEditor content={content} setContent={setContent} />}
        {activeTab === 'process' && <ProcessEditor content={content} setContent={setContent} />}
        {activeTab === 'stats' && <StatsEditor content={content} setContent={setContent} />}
        {activeTab === 'faq' && <FAQEditor content={content} setContent={setContent} />}
        {activeTab === 'about' && <AboutEditor content={content} setContent={setContent} />}
        {activeTab === 'seo' && <SeoEditor content={content} setContent={setContent} />}
      </div>
    </div>
  )
}

function ImageUploader({ currentImage, onUpload, folder, token }: { currentImage: string; onUpload: (url: string) => void; folder: string; token: string }) {
  const fileRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    const formData = new FormData()
    formData.append('file', file)
    formData.append('folder', folder)
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    })
    if (res.ok) {
      const { url } = await res.json()
      onUpload(url)
    }
    setUploading(false)
  }

  return (
    <div className="space-y-2">
      <div className="relative w-full h-40 rounded-xl overflow-hidden bg-white/5 border border-white/10">
        {currentImage ? (
          <Image src={currentImage} alt="" fill className="object-cover" />
        ) : (
          <div className="flex items-center justify-center h-full text-dark-600"><ImageIcon className="w-8 h-8" /></div>
        )}
      </div>
      <input ref={fileRef} type="file" accept="image/*" onChange={handleUpload} className="hidden" />
      <button
        onClick={() => fileRef.current?.click()}
        disabled={uploading}
        className="w-full px-3 py-2 text-sm glass rounded-lg text-dark-400 hover:text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2"
      >
        <Upload className="w-4 h-4" /> {uploading ? 'Загрузка...' : 'Загрузить фото'}
      </button>
    </div>
  )
}

function ServicesEditor({ content, setContent, token }: { content: ContentData; setContent: (c: ContentData) => void; token: string }) {
  const updateService = (index: number, field: string, value: string | string[]) => {
    const updated = [...content.services]
    updated[index] = { ...updated[index], [field]: value }
    setContent({ ...content, services: updated })
  }

  return (
    <div className="space-y-6">
      {content.services.map((service, i) => (
        <div key={service.id} className="glass-card p-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <ImageUploader
              currentImage={service.image}
              onUpload={(url) => updateService(i, 'image', url)}
              folder="services"
              token={token}
            />
            <div className="lg:col-span-3 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-dark-600 mb-1 block">Название</label>
                  <input value={service.title} onChange={(e) => updateService(i, 'title', e.target.value)} className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50" />
                </div>
                <div>
                  <label className="text-xs text-dark-600 mb-1 block">Цена от</label>
                  <input value={service.priceFrom} onChange={(e) => updateService(i, 'priceFrom', e.target.value)} className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50" />
                </div>
              </div>
              <div>
                <label className="text-xs text-dark-600 mb-1 block">Описание</label>
                <textarea value={service.description} onChange={(e) => updateService(i, 'description', e.target.value)} rows={2} className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50 resize-none" />
              </div>
              <div>
                <label className="text-xs text-dark-600 mb-1 block">Особенности (через запятую)</label>
                <input value={service.features.join(', ')} onChange={(e) => updateService(i, 'features', e.target.value.split(', '))} className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

function ReviewsEditor({ content, setContent }: { content: ContentData; setContent: (c: ContentData) => void }) {
  const updateReview = (index: number, field: string, value: string | number) => {
    const updated = [...content.reviews]
    updated[index] = { ...updated[index], [field]: value }
    setContent({ ...content, reviews: updated })
  }

  const addReview = () => {
    setContent({ ...content, reviews: [...content.reviews, { name: '', car: '', text: '', rating: 5, service: '' }] })
  }

  const removeReview = (index: number) => {
    setContent({ ...content, reviews: content.reviews.filter((_, i) => i !== index) })
  }

  return (
    <div className="space-y-4">
      {content.reviews.map((review, i) => (
        <div key={i} className="glass-card p-6">
          <div className="flex justify-between items-start mb-4">
            <span className="text-sm font-medium text-dark-400">Отзыв #{i + 1}</span>
            <button onClick={() => removeReview(i)} className="text-dark-600 hover:text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <input placeholder="Имя" value={review.name} onChange={(e) => updateReview(i, 'name', e.target.value)} className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50" />
            <input placeholder="Авто" value={review.car} onChange={(e) => updateReview(i, 'car', e.target.value)} className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50" />
            <input placeholder="Услуга" value={review.service} onChange={(e) => updateReview(i, 'service', e.target.value)} className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50" />
          </div>
          <textarea placeholder="Текст отзыва" value={review.text} onChange={(e) => updateReview(i, 'text', e.target.value)} rows={2} className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50 resize-none" />
        </div>
      ))}
      <button onClick={addReview} className="w-full py-3 glass rounded-xl text-sm text-dark-400 hover:text-primary-400 hover:border-primary-400/30 transition-all flex items-center justify-center gap-2">
        <Plus className="w-4 h-4" /> Добавить отзыв
      </button>
    </div>
  )
}

function ContactsEditor({ content, setContent }: { content: ContentData; setContent: (c: ContentData) => void }) {
  const update = (field: string, value: string) => {
    setContent({ ...content, contacts: { ...content.contacts, [field]: value } })
  }

  return (
    <div className="glass-card p-6 max-w-2xl">
      <h3 className="text-lg font-semibold mb-6">Контактная информация</h3>
      <div className="space-y-4">
        {[
          { label: 'Телефон', field: 'phone', placeholder: '+7 (999) 123-45-67' },
          { label: 'Адрес', field: 'address', placeholder: 'г. Краснодар, ул. ...' },
          { label: 'Часы работы', field: 'workHours', placeholder: 'Пн-Сб: 9:00 — 20:00' },
          { label: 'Telegram', field: 'telegram', placeholder: '@sb_auto_krd' },
          { label: 'WhatsApp', field: 'whatsapp', placeholder: '+79991234567' },
          { label: 'ВКонтакте', field: 'vk', placeholder: 'sb_auto_krd' },
        ].map((item) => (
          <div key={item.field}>
            <label className="text-xs text-dark-600 mb-1 block">{item.label}</label>
            <input
              value={(content.contacts as Record<string, string>)[item.field] || ''}
              onChange={(e) => update(item.field, e.target.value)}
              placeholder={item.placeholder}
              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

function GalleryEditor({ content, setContent, token }: { content: ContentData; setContent: (c: ContentData) => void; token: string }) {
  const fileRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return
    setUploading(true)
    for (const file of Array.from(files)) {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('folder', 'gallery')
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      })
      if (res.ok) {
        const { url } = await res.json()
        setContent({ ...content, gallery: [...content.gallery, url] })
      }
    }
    setUploading(false)
  }

  const removeImage = (index: number) => {
    setContent({ ...content, gallery: content.gallery.filter((_, i) => i !== index) })
  }

  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">
        {content.gallery.map((url, i) => (
          <div key={i} className="relative group rounded-xl overflow-hidden h-40">
            <Image src={url} alt="" fill className="object-cover" />
            <button onClick={() => removeImage(i)} className="absolute top-2 right-2 w-8 h-8 bg-red-500/80 backdrop-blur-sm rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
      <input ref={fileRef} type="file" accept="image/*" multiple onChange={handleUpload} className="hidden" />
      <button
        onClick={() => fileRef.current?.click()}
        disabled={uploading}
        className="w-full py-4 glass rounded-xl text-sm text-dark-400 hover:text-primary-400 hover:border-primary-400/30 transition-all flex items-center justify-center gap-2 border-2 border-dashed border-white/10"
      >
        <Upload className="w-5 h-5" /> {uploading ? 'Загрузка...' : 'Загрузить фото (можно несколько)'}
      </button>
    </div>
  )
}

function SoundInsulationEditor({ content, setContent }: { content: ContentData; setContent: (c: ContentData) => void }) {
  const zones = content.soundInsulation?.zones || []

  const updateZone = (index: number, field: string, value: string) => {
    const updated = [...zones]
    updated[index] = { ...updated[index], [field]: value }
    setContent({ ...content, soundInsulation: { zones: updated } })
  }

  const addZone = () => {
    const newZone = { id: `zone_${Date.now()}`, name: '', price: '0', description: '' }
    setContent({ ...content, soundInsulation: { zones: [...zones, newZone] } })
  }

  const removeZone = (index: number) => {
    setContent({ ...content, soundInsulation: { zones: zones.filter((_, i) => i !== index) } })
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-semibold">Зоны шумоизоляции</h3>
        <p className="text-xs text-dark-500">Редактируйте цены для калькулятора на /calculator</p>
      </div>
      {zones.map((zone, i) => (
        <div key={zone.id} className="glass-card p-5">
          <div className="flex justify-between items-start mb-3">
            <span className="text-sm font-medium text-dark-400">ID: {zone.id}</span>
            <button onClick={() => removeZone(i)} className="text-dark-600 hover:text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-xs text-dark-600 mb-1 block">Название</label>
              <input
                value={zone.name}
                onChange={(e) => updateZone(i, 'name', e.target.value)}
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50"
              />
            </div>
            <div>
              <label className="text-xs text-dark-600 mb-1 block">Цена (₽)</label>
              <input
                value={zone.price}
                onChange={(e) => updateZone(i, 'price', e.target.value)}
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50"
              />
            </div>
            <div>
              <label className="text-xs text-dark-600 mb-1 block">Описание</label>
              <input
                value={zone.description}
                onChange={(e) => updateZone(i, 'description', e.target.value)}
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50"
              />
            </div>
          </div>
        </div>
      ))}
      <button onClick={addZone} className="w-full py-3 glass rounded-xl text-sm text-dark-400 hover:text-primary-400 hover:border-primary-400/30 transition-all flex items-center justify-center gap-2">
        <Plus className="w-4 h-4" /> Добавить зону
      </button>
    </div>
  )
}

function HeroEditor({ content, setContent, token }: { content: ContentData; setContent: (c: ContentData) => void; token: string }) {
  const videoRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)

  const update = (field: string, value: string) => {
    setContent({ ...content, hero: { ...content.hero, [field]: value } })
  }

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    const formData = new FormData()
    formData.append('file', file)
    formData.append('folder', 'hero')
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    })
    if (res.ok) {
      const { url } = await res.json()
      update('video', url)
    }
    setUploading(false)
  }

  return (
    <div className="glass-card p-6 max-w-2xl">
      <h3 className="text-lg font-semibold mb-6">Главная секция (Hero)</h3>
      <div className="space-y-6">
        {/* Video */}
        <div>
          <label className="text-xs text-dark-600 mb-2 block font-semibold uppercase tracking-wider">Фоновое видео</label>
          {content.hero.video ? (
            <div className="space-y-3">
              <div className="relative rounded-xl overflow-hidden bg-black">
                <video src={content.hero.video} autoPlay muted loop playsInline className="w-full h-48 object-cover" />
                <div className="absolute inset-0 bg-dark-950/30" />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => videoRef.current?.click()}
                  className="flex-1 px-3 py-2 text-sm glass rounded-lg text-dark-400 hover:text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                >
                  <Upload className="w-4 h-4" /> Заменить видео
                </button>
                <button
                  onClick={() => update('video', '')}
                  className="px-3 py-2 text-sm glass rounded-lg text-red-400 hover:bg-red-500/10 transition-all flex items-center justify-center gap-2"
                >
                  <Trash2 className="w-4 h-4" /> Удалить
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => videoRef.current?.click()}
              disabled={uploading}
              className="w-full py-8 glass rounded-xl text-sm text-dark-400 hover:text-primary-400 hover:border-primary-400/30 transition-all flex flex-col items-center justify-center gap-2 border-2 border-dashed border-white/10"
            >
              <Upload className="w-6 h-6" />
              {uploading ? 'Загрузка видео...' : 'Загрузить видео (MP4, WebM, до 100 МБ)'}
              <span className="text-xs text-dark-600">Видео будет проигрываться на фоне главного экрана</span>
            </button>
          )}
          <input ref={videoRef} type="file" accept="video/mp4,video/webm,video/quicktime" onChange={handleVideoUpload} className="hidden" />
        </div>

        {/* Fallback image */}
        <div>
          <label className="text-xs text-dark-600 mb-2 block font-semibold uppercase tracking-wider">Фоновое изображение {content.hero.video ? '(запасное, если нет видео)' : ''}</label>
          <ImageUploader
            currentImage={content.hero.image}
            onUpload={(url) => update('image', url)}
            folder="services"
            token={token}
          />
        </div>

        <div className="glow-line" />

        <div>
          <label className="text-xs text-dark-600 mb-1 block">Заголовок</label>
          <input value={content.hero.title} onChange={(e) => update('title', e.target.value)} className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50" />
        </div>
        <div>
          <label className="text-xs text-dark-600 mb-1 block">Подзаголовок</label>
          <input value={content.hero.subtitle} onChange={(e) => update('subtitle', e.target.value)} className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50" />
        </div>
        <div>
          <label className="text-xs text-dark-600 mb-1 block">Описание</label>
          <textarea value={content.hero.description} onChange={(e) => update('description', e.target.value)} rows={3} className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50 resize-none" />
        </div>
      </div>
    </div>
  )
}

function ProcessEditor({ content, setContent }: { content: ContentData; setContent: (c: ContentData) => void }) {
  const steps = content.processSteps || []

  const updateStep = (index: number, field: string, value: string) => {
    const updated = [...steps]
    updated[index] = { ...updated[index], [field]: value }
    setContent({ ...content, processSteps: updated })
  }

  const addStep = () => {
    const newStep = { step: steps.length + 1, title: '', description: '' }
    setContent({ ...content, processSteps: [...steps, newStep] })
  }

  const removeStep = (index: number) => {
    const updated = steps.filter((_, i) => i !== index).map((s, i) => ({ ...s, step: i + 1 }))
    setContent({ ...content, processSteps: updated })
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-semibold">Этапы работы</h3>
        <p className="text-xs text-dark-500">Блок «Как мы работаем» на главной странице</p>
      </div>
      {steps.map((step, i) => (
        <div key={i} className="glass-card p-5">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-bold text-primary-400">Шаг {step.step}</span>
            <button onClick={() => removeStep(i)} className="text-dark-600 hover:text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-dark-600 mb-1 block">Название</label>
              <input value={step.title} onChange={(e) => updateStep(i, 'title', e.target.value)} className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50" />
            </div>
            <div>
              <label className="text-xs text-dark-600 mb-1 block">Описание</label>
              <input value={step.description} onChange={(e) => updateStep(i, 'description', e.target.value)} className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50" />
            </div>
          </div>
        </div>
      ))}
      <button onClick={addStep} className="w-full py-3 glass rounded-xl text-sm text-dark-400 hover:text-primary-400 hover:border-primary-400/30 transition-all flex items-center justify-center gap-2">
        <Plus className="w-4 h-4" /> Добавить шаг
      </button>
    </div>
  )
}

function StatsEditor({ content, setContent }: { content: ContentData; setContent: (c: ContentData) => void }) {
  const stats = content.stats || []

  const updateStat = (index: number, field: string, value: string) => {
    const updated = [...stats]
    updated[index] = { ...updated[index], [field]: field === 'value' ? Number(value) : value }
    setContent({ ...content, stats: updated })
  }

  const addStat = () => {
    setContent({ ...content, stats: [...stats, { value: 0, suffix: '', label: '' }] })
  }

  const removeStat = (index: number) => {
    setContent({ ...content, stats: stats.filter((_, i) => i !== index) })
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-semibold">Статистика</h3>
        <p className="text-xs text-dark-500">Счётчики в секции «О нас»</p>
      </div>
      {stats.map((stat, i) => (
        <div key={i} className="glass-card p-5">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-medium text-dark-400">Показатель {i + 1}</span>
            <button onClick={() => removeStat(i)} className="text-dark-600 hover:text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-xs text-dark-600 mb-1 block">Число</label>
              <input type="number" value={stat.value} onChange={(e) => updateStat(i, 'value', e.target.value)} className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50" />
            </div>
            <div>
              <label className="text-xs text-dark-600 mb-1 block">Суффикс (+, %, и т.д.)</label>
              <input value={stat.suffix} onChange={(e) => updateStat(i, 'suffix', e.target.value)} className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50" />
            </div>
            <div>
              <label className="text-xs text-dark-600 mb-1 block">Подпись</label>
              <input value={stat.label} onChange={(e) => updateStat(i, 'label', e.target.value)} className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50" />
            </div>
          </div>
        </div>
      ))}
      <button onClick={addStat} className="w-full py-3 glass rounded-xl text-sm text-dark-400 hover:text-primary-400 hover:border-primary-400/30 transition-all flex items-center justify-center gap-2">
        <Plus className="w-4 h-4" /> Добавить показатель
      </button>
    </div>
  )
}

function FAQEditor({ content, setContent }: { content: ContentData; setContent: (c: ContentData) => void }) {
  const faq = content.faq || []

  const updateFaq = (index: number, field: string, value: string) => {
    const updated = [...faq]
    updated[index] = { ...updated[index], [field]: value }
    setContent({ ...content, faq: updated })
  }

  const addFaq = () => {
    setContent({ ...content, faq: [...faq, { question: '', answer: '' }] })
  }

  const removeFaq = (index: number) => {
    setContent({ ...content, faq: faq.filter((_, i) => i !== index) })
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-semibold">Частые вопросы (FAQ)</h3>
        <p className="text-xs text-dark-500">Блок FAQ на главной странице</p>
      </div>
      {faq.map((item, i) => (
        <div key={i} className="glass-card p-5">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-bold text-primary-400">Вопрос {i + 1}</span>
            <button onClick={() => removeFaq(i)} className="text-dark-600 hover:text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
          </div>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-dark-600 mb-1 block">Вопрос</label>
              <input value={item.question} onChange={(e) => updateFaq(i, 'question', e.target.value)} className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50" />
            </div>
            <div>
              <label className="text-xs text-dark-600 mb-1 block">Ответ</label>
              <textarea value={item.answer} onChange={(e) => updateFaq(i, 'answer', e.target.value)} rows={3} className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50 resize-none" />
            </div>
          </div>
        </div>
      ))}
      <button onClick={addFaq} className="w-full py-3 glass rounded-xl text-sm text-dark-400 hover:text-primary-400 hover:border-primary-400/30 transition-all flex items-center justify-center gap-2">
        <Plus className="w-4 h-4" /> Добавить вопрос
      </button>
    </div>
  )
}

function SeoEditor({ content, setContent }: { content: ContentData; setContent: (c: ContentData) => void }) {
  const seo = content.seo || {
    global: { title: '', description: '', keywords: '', ogImage: '' },
    pages: {},
    yandexMetrika: '',
    googleAnalytics: '',
    yandexVerification: '',
    googleVerification: '',
  }

  const updateGlobal = (field: string, value: string) => {
    setContent({ ...content, seo: { ...seo, global: { ...seo.global, [field]: value } } })
  }

  const updatePage = (page: string, field: string, value: string) => {
    const pages = { ...seo.pages }
    pages[page] = { ...(pages[page] || { title: '', description: '' }), [field]: value }
    setContent({ ...content, seo: { ...seo, pages } })
  }

  const updateField = (field: string, value: string) => {
    setContent({ ...content, seo: { ...seo, [field]: value } })
  }

  const pagesList = [
    { id: 'contacts', name: 'Контакты (/contacts)' },
    { id: 'calculator', name: 'Калькулятор (/calculator)' },
    { id: 'oklejka', name: 'Оклейка (/services/oklejka)' },
    { id: 'polirovka', name: 'Полировка (/services/polirovka)' },
    { id: 'himchistka', name: 'Химчистка (/services/himchistka)' },
    { id: 'shumoizolyaciya', name: 'Шумоизоляция (/services/shumoizolyaciya)' },
  ]

  return (
    <div className="space-y-8 max-w-3xl">
      {/* Global SEO */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold mb-2">Глобальные мета-теги</h3>
        <p className="text-xs text-dark-500 mb-6">Основные настройки SEO для главной страницы и сайта в целом</p>
        <div className="space-y-4">
          <div>
            <label className="text-xs text-dark-600 mb-1 block">Title (заголовок сайта)</label>
            <input
              value={seo.global.title}
              onChange={(e) => updateGlobal('title', e.target.value)}
              placeholder="СБ-Авто | Студия детейлинга в Краснодаре"
              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50"
            />
            <span className="text-[10px] text-dark-600 mt-1 block">{seo.global.title.length}/70 символов (рекомендуется до 70)</span>
          </div>
          <div>
            <label className="text-xs text-dark-600 mb-1 block">Description (описание)</label>
            <textarea
              value={seo.global.description}
              onChange={(e) => updateGlobal('description', e.target.value)}
              rows={3}
              placeholder="Профессиональный детейлинг в Краснодаре..."
              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50 resize-none"
            />
            <span className="text-[10px] text-dark-600 mt-1 block">{seo.global.description.length}/160 символов (рекомендуется до 160)</span>
          </div>
          <div>
            <label className="text-xs text-dark-600 mb-1 block">Keywords (ключевые слова через запятую)</label>
            <input
              value={seo.global.keywords}
              onChange={(e) => updateGlobal('keywords', e.target.value)}
              placeholder="детейлинг Краснодар, оклейка PPF, полировка авто"
              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50"
            />
          </div>
        </div>
      </div>

      {/* Page-level SEO */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold mb-2">SEO для отдельных страниц</h3>
        <p className="text-xs text-dark-500 mb-6">Title и Description для каждой страницы сайта</p>
        <div className="space-y-6">
          {pagesList.map((page) => (
            <div key={page.id} className="p-4 bg-white/[0.02] border border-white/[0.06] rounded-xl space-y-3">
              <span className="text-sm font-medium text-primary-400">{page.name}</span>
              <div>
                <label className="text-xs text-dark-600 mb-1 block">Title</label>
                <input
                  value={seo.pages[page.id]?.title || ''}
                  onChange={(e) => updatePage(page.id, 'title', e.target.value)}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50"
                />
              </div>
              <div>
                <label className="text-xs text-dark-600 mb-1 block">Description</label>
                <textarea
                  value={seo.pages[page.id]?.description || ''}
                  onChange={(e) => updatePage(page.id, 'description', e.target.value)}
                  rows={2}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50 resize-none"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Analytics & Verification */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold mb-2">Аналитика и верификация</h3>
        <p className="text-xs text-dark-500 mb-6">Счётчики посещаемости и верификация в поисковых системах</p>
        <div className="space-y-4">
          <div>
            <label className="text-xs text-dark-600 mb-1 block">Яндекс.Метрика (ID счётчика)</label>
            <input
              value={seo.yandexMetrika}
              onChange={(e) => updateField('yandexMetrika', e.target.value)}
              placeholder="12345678"
              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50"
            />
            <span className="text-[10px] text-dark-600 mt-1 block">Создайте счётчик на metrika.yandex.ru и вставьте его номер</span>
          </div>
          <div>
            <label className="text-xs text-dark-600 mb-1 block">Google Analytics (ID)</label>
            <input
              value={seo.googleAnalytics}
              onChange={(e) => updateField('googleAnalytics', e.target.value)}
              placeholder="G-XXXXXXXXXX"
              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50"
            />
            <span className="text-[10px] text-dark-600 mt-1 block">ID из Google Analytics 4 (начинается с G-)</span>
          </div>
          <div className="glow-line my-4" />
          <div>
            <label className="text-xs text-dark-600 mb-1 block">Яндекс.Вебмастер (верификация)</label>
            <input
              value={seo.yandexVerification}
              onChange={(e) => updateField('yandexVerification', e.target.value)}
              placeholder="abcdef1234567890"
              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50"
            />
            <span className="text-[10px] text-dark-600 mt-1 block">Код из Яндекс.Вебмастер → Настройки → Права доступа → Мета-тег</span>
          </div>
          <div>
            <label className="text-xs text-dark-600 mb-1 block">Google Search Console (верификация)</label>
            <input
              value={seo.googleVerification}
              onChange={(e) => updateField('googleVerification', e.target.value)}
              placeholder="abcdef1234567890"
              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50"
            />
            <span className="text-[10px] text-dark-600 mt-1 block">Код из Google Search Console → Настройки → Подтверждение → HTML-тег</span>
          </div>
        </div>
      </div>

      {/* SEO Preview */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold mb-4">Предпросмотр в поиске Google</h3>
        <div className="bg-white rounded-xl p-4 text-left">
          <div className="text-blue-700 text-lg font-medium leading-tight truncate">{seo.global.title || 'Заголовок сайта'}</div>
          <div className="text-green-700 text-sm mt-1">sb-dtl.ru</div>
          <div className="text-gray-600 text-sm mt-1 line-clamp-2">{seo.global.description || 'Описание сайта для поисковых систем...'}</div>
        </div>
      </div>
    </div>
  )
}

function AboutEditor({ content, setContent }: { content: ContentData; setContent: (c: ContentData) => void }) {
  const about = content.about || { title: '', description: '', advantages: [] }

  const updateField = (field: string, value: string) => {
    setContent({ ...content, about: { ...about, [field]: value } })
  }

  const updateAdvantage = (index: number, field: string, value: string) => {
    const updated = [...about.advantages]
    updated[index] = { ...updated[index], [field]: value }
    setContent({ ...content, about: { ...about, advantages: updated } })
  }

  const addAdvantage = () => {
    setContent({ ...content, about: { ...about, advantages: [...about.advantages, { title: '', description: '' }] } })
  }

  const removeAdvantage = (index: number) => {
    setContent({ ...content, about: { ...about, advantages: about.advantages.filter((_: any, i: number) => i !== index) } })
  }

  return (
    <div className="space-y-6">
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold mb-4">Секция «О нас»</h3>
        <div className="space-y-4">
          <div>
            <label className="text-xs text-dark-600 mb-1 block">Заголовок</label>
            <input value={about.title} onChange={(e) => updateField('title', e.target.value)} className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50" />
          </div>
          <div>
            <label className="text-xs text-dark-600 mb-1 block">Описание</label>
            <textarea value={about.description} onChange={(e) => updateField('description', e.target.value)} rows={4} className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50 resize-none" />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Преимущества</h3>
          <p className="text-xs text-dark-500">Карточки в правой части секции «О нас»</p>
        </div>
        {about.advantages.map((adv: any, i: number) => (
          <div key={i} className="glass-card p-5">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-medium text-dark-400">Преимущество {i + 1}</span>
              <button onClick={() => removeAdvantage(i)} className="text-dark-600 hover:text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-dark-600 mb-1 block">Название</label>
                <input value={adv.title} onChange={(e) => updateAdvantage(i, 'title', e.target.value)} className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50" />
              </div>
              <div>
                <label className="text-xs text-dark-600 mb-1 block">Описание</label>
                <input value={adv.description} onChange={(e) => updateAdvantage(i, 'description', e.target.value)} className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50" />
              </div>
            </div>
          </div>
        ))}
        <button onClick={addAdvantage} className="w-full py-3 glass rounded-xl text-sm text-dark-400 hover:text-primary-400 hover:border-primary-400/30 transition-all flex items-center justify-center gap-2">
          <Plus className="w-4 h-4" /> Добавить преимущество
        </button>
      </div>
    </div>
  )
}

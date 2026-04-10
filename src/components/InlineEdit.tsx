'use client'

import { createContext, useContext, useState, useEffect, useRef, ReactNode, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { Pencil, Save, Eye, Check, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

/* ─────────────────────────── Context ─────────────────────────── */

interface InlineEditCtx {
  isAdmin: boolean
  editMode: boolean
  setEditMode: (v: boolean) => void
  content: any
  updateContent: (path: string, value: any) => void
  saveAll: () => Promise<void>
  saving: boolean
}

const Ctx = createContext<InlineEditCtx>({
  isAdmin: false,
  editMode: false,
  setEditMode: () => {},
  content: null,
  updateContent: () => {},
  saveAll: async () => {},
  saving: false,
})

export const useInlineEdit = () => useContext(Ctx)

/* ─────────────────────────── Provider ─────────────────────────── */

export function InlineEditProvider({
  children,
  content,
  onContentChange,
}: {
  children: ReactNode
  content: any
  onContentChange: (c: any) => void
}) {
  const [isAdmin, setIsAdmin] = useState(false)
  const [editMode, setEditMode] = useState(false)
  const [saving, setSaving] = useState(false)
  const contentRef = useRef(content)
  contentRef.current = content

  useEffect(() => {
    setIsAdmin(!!localStorage.getItem('sb-admin-token'))
  }, [])

  const updateContent = useCallback(
    (path: string, value: any) => {
      const c = JSON.parse(JSON.stringify(contentRef.current))
      const keys = path.split('.')
      let obj = c
      for (let i = 0; i < keys.length - 1; i++) {
        const k = /^\d+$/.test(keys[i]) ? Number(keys[i]) : keys[i]
        obj = obj[k]
      }
      const last = /^\d+$/.test(keys[keys.length - 1]) ? Number(keys[keys.length - 1]) : keys[keys.length - 1]
      obj[last] = value
      onContentChange(c)
    },
    [onContentChange],
  )

  const saveAll = useCallback(async () => {
    const token = localStorage.getItem('sb-admin-token')
    if (!token) return
    setSaving(true)
    try {
      await fetch('/api/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(contentRef.current),
      })
    } catch {}
    setSaving(false)
  }, [])

  return (
    <Ctx.Provider value={{ isAdmin, editMode, setEditMode, content, updateContent, saveAll, saving }}>
      {children}
      {isAdmin && <EditToolbar />}
    </Ctx.Provider>
  )
}

/* ─────────────────────────── Toolbar ─────────────────────────── */

function EditToolbar() {
  const { editMode, setEditMode, saveAll, saving } = useInlineEdit()
  const [saved, setSaved] = useState(false)

  const handleSave = async () => {
    await saveAll()
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <motion.div initial={{ y: 100 }} animate={{ y: 0 }} className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999]">
      <div className="flex items-center gap-3 px-5 py-3 bg-dark-900/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl shadow-black/50">
        <button
          onClick={() => setEditMode(!editMode)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            editMode ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30' : 'bg-white/5 text-dark-400 hover:text-white hover:bg-white/10'
          }`}
        >
          {editMode ? (
            <>
              <Eye className="w-4 h-4" /> Просмотр
            </>
          ) : (
            <>
              <Pencil className="w-4 h-4" /> Редактировать
            </>
          )}
        </button>

        <AnimatePresence>
          {editMode && (
            <motion.button
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 'auto', opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-green-500/20 text-green-400 hover:bg-green-500/30 transition-colors overflow-hidden whitespace-nowrap"
            >
              {saved ? (
                <>
                  <Check className="w-4 h-4" /> Сохранено
                </>
              ) : saving ? (
                'Сохраняю...'
              ) : (
                <>
                  <Save className="w-4 h-4" /> Сохранить
                </>
              )}
            </motion.button>
          )}
        </AnimatePresence>

        <div className="w-px h-6 bg-white/10" />
        <a href="/admin" className="text-xs text-dark-600 hover:text-dark-400 transition-colors px-2">
          Админка
        </a>
      </div>
    </motion.div>
  )
}

/* ─────────────────────────── EditableText ─────────────────────────── */

export function EditableText({
  path,
  multiline = false,
  type = 'text',
  children,
}: {
  path: string
  multiline?: boolean
  type?: 'text' | 'number'
  children: ReactNode
}) {
  const { editMode, updateContent, content } = useInlineEdit()
  const [open, setOpen] = useState(false)
  const [val, setVal] = useState('')
  const [rect, setRect] = useState<DOMRect | null>(null)
  const triggerRef = useRef<HTMLSpanElement>(null)
  const inputRef = useRef<HTMLTextAreaElement | HTMLInputElement>(null)
  const popupRef = useRef<HTMLDivElement>(null)

  const getValue = (): string => {
    const keys = path.split('.')
    let obj: any = content
    for (const k of keys) {
      if (obj == null) return ''
      const key = /^\d+$/.test(k) ? Number(k) : k
      obj = obj[key]
    }
    return String(obj ?? '')
  }

  const handleOpen = () => {
    if (!triggerRef.current) return
    setVal(getValue())
    setRect(triggerRef.current.getBoundingClientRect())
    setOpen(true)
  }

  const handleSave = () => {
    const finalVal = type === 'number' ? Number(val) : val
    updateContent(path, finalVal)
    setOpen(false)
  }

  // Close on Escape globally
  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [open])

  // Focus input when popup opens
  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [open])

  if (!editMode) return <>{children}</>

  // Compute popup position (below element, clamped to viewport)
  const popupStyle: React.CSSProperties = rect
    ? {
        top: rect.bottom + 200 > window.innerHeight ? Math.max(8, rect.top - 180) : rect.bottom + 8,
        left: Math.max(8, Math.min(rect.left, window.innerWidth - 360)),
        minWidth: Math.max(280, Math.min(rect.width + 40, 500)),
      }
    : { top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }

  return (
    <>
      <span
        ref={triggerRef}
        className="relative inline group/edit cursor-pointer"
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
          handleOpen()
        }}
      >
        {children}
        {/* Hover ring */}
        <span className="absolute -inset-1 rounded-lg ring-2 ring-transparent group-hover/edit:ring-primary-500/40 group-hover/edit:bg-primary-500/5 transition-all pointer-events-none" />
        {/* Pencil icon */}
        <span className="absolute -top-2.5 -right-2.5 w-5 h-5 bg-primary-500 rounded-full items-center justify-center shadow-lg shadow-primary-500/30 z-20 hidden group-hover/edit:flex pointer-events-none">
          <Pencil className="w-2.5 h-2.5 text-white" />
        </span>
      </span>

      {/* Editor popup via portal */}
      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="fixed inset-0 z-[99999]" onClick={() => setOpen(false)}>
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]" />
            {/* Popup */}
            <motion.div
              ref={popupRef}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="fixed bg-dark-800/95 backdrop-blur-xl border border-primary-500/30 rounded-2xl shadow-2xl shadow-black/50 p-4"
              style={popupStyle}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-xs text-dark-500 mb-2 font-medium uppercase tracking-wider">Редактирование</div>
              {multiline ? (
                <textarea
                  ref={inputRef as any}
                  value={val}
                  onChange={(e) => setVal(e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-dark-600 focus:outline-none focus:border-primary-500/50 resize-y"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleSave()
                  }}
                />
              ) : (
                <input
                  ref={inputRef as any}
                  type={type}
                  value={val}
                  onChange={(e) => setVal(e.target.value)}
                  className="w-full px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-dark-600 focus:outline-none focus:border-primary-500/50"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSave()
                  }}
                />
              )}
              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleSave}
                    className="flex items-center gap-1.5 px-4 py-2 bg-primary-500 text-white rounded-xl text-xs font-medium hover:bg-primary-600 transition-colors"
                  >
                    <Check className="w-3.5 h-3.5" /> Применить
                  </button>
                  <button
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-1.5 px-4 py-2 bg-white/5 text-dark-400 rounded-xl text-xs hover:bg-white/10 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" /> Отмена
                  </button>
                </div>
                {multiline && <span className="text-[10px] text-dark-600">Ctrl+Enter = сохранить</span>}
              </div>
            </motion.div>
          </div>,
          document.body,
        )}
    </>
  )
}

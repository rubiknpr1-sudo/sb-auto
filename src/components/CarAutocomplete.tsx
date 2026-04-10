'use client'

import { useState, useRef, useEffect } from 'react'
import { Car, ChevronDown } from 'lucide-react'
import { searchCars } from '@/data/cars'

interface CarAutocompleteProps {
  value: string
  onChange: (value: string) => void
}

export default function CarAutocomplete({ value, onChange }: CarAutocompleteProps) {
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const wrapperRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (activeIndex >= 0 && listRef.current) {
      const item = listRef.current.children[activeIndex] as HTMLElement
      item?.scrollIntoView({ block: 'nearest' })
    }
  }, [activeIndex])

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    onChange(val)
    const results = searchCars(val)
    setSuggestions(results)
    setIsOpen(results.length > 0)
    setActiveIndex(-1)
  }

  const handleSelect = (car: string) => {
    onChange(car)
    setIsOpen(false)
    setSuggestions([])
    setActiveIndex(-1)
    inputRef.current?.blur()
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen || suggestions.length === 0) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex(prev => (prev < suggestions.length - 1 ? prev + 1 : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex(prev => (prev > 0 ? prev - 1 : suggestions.length - 1))
    } else if (e.key === 'Enter' && activeIndex >= 0) {
      e.preventDefault()
      handleSelect(suggestions[activeIndex])
    } else if (e.key === 'Escape') {
      setIsOpen(false)
    }
  }

  const handleFocus = () => {
    if (value.length >= 1) {
      const results = searchCars(value)
      setSuggestions(results)
      setIsOpen(results.length > 0)
    }
  }

  return (
    <div ref={wrapperRef} className="relative">
      <Car className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-600 z-10" />
      <input
        ref={inputRef}
        type="text"
        placeholder="Марка и модель автомобиля"
        value={value}
        onChange={handleInput}
        onKeyDown={handleKeyDown}
        onFocus={handleFocus}
        autoComplete="off"
        className="w-full pl-12 pr-10 py-3.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-dark-600
                   focus:outline-none focus:border-primary-500/50 focus:bg-white/10 focus:ring-1 focus:ring-primary-500/20
                   transition-all duration-300"
      />
      <ChevronDown className={`absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-600 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />

      {isOpen && suggestions.length > 0 && (
        <ul
          ref={listRef}
          className="absolute z-50 w-full mt-1.5 py-1.5 bg-dark-900/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl max-h-60 overflow-auto"
        >
          {suggestions.map((car, i) => (
            <li
              key={car}
              onClick={() => handleSelect(car)}
              className={`px-4 py-2.5 text-sm cursor-pointer transition-colors flex items-center gap-3
                ${i === activeIndex ? 'bg-primary-500/20 text-primary-300' : 'text-dark-300 hover:bg-white/5 hover:text-white'}`}
            >
              <Car className="w-3.5 h-3.5 flex-shrink-0 opacity-50" />
              <span>{car}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

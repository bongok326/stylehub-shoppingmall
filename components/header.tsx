'use client'

import Link from 'next/link'
import { ShoppingBag, Menu, X } from 'lucide-react'
import { useState } from 'react'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed top-0 w-full bg-background/80 backdrop-blur-sm border-b border-border z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <ShoppingBag className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground hidden sm:block">StyleHub</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#collections" className="text-foreground hover:text-accent transition-colors">
              컬렉션
            </a>
            <a href="#features" className="text-foreground hover:text-accent transition-colors">
              회사소개
            </a>
            <a href="#contact" className="text-foreground hover:text-accent transition-colors">
              연락처
            </a>
          </div>

          {/* CTA Button */}
          <div className="hidden sm:block">
            <button className="bg-accent text-accent-foreground px-6 py-2 rounded-lg hover:bg-accent/90 transition-colors font-medium">
              쇼핑하기
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-border">
            <a href="#collections" className="block py-2 text-foreground hover:text-accent transition-colors">
              컬렉션
            </a>
            <a href="#features" className="block py-2 text-foreground hover:text-accent transition-colors">
              회사소개
            </a>
            <a href="#contact" className="block py-2 text-foreground hover:text-accent transition-colors">
              연락처
            </a>
            <Link
              href="/careers"
              className="block w-full mt-4 bg-accent text-accent-foreground py-2 rounded-lg hover:bg-accent/90 transition-colors font-medium text-center"
              onClick={() => setIsOpen(false)}
            >
              채용정보
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}

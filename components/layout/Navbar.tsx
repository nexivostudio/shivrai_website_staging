"use client"

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

const links = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Process', href: '/#process' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 bg-[#FAF8F5] border-b border-[#C9C6BE]/40" style={{ boxShadow: '0 1px 12px rgba(43,42,40,0.06)' }}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between h-[72px]">
        {/* Logo */}
        <Link href="/" className="flex items-center">
  <Image
    src="/images/logo_new.png"
    alt="Shivrai Interior & Landscape"
    width={550}
    height={150}
    priority
    className="h-12 w-auto object-contain"
  />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-[13px] font-medium tracking-wide transition-colors duration-200 ${
                pathname === l.href
                  ? 'text-[#C8571E]'
                  : 'text-[#2B2A28] hover:text-[#C8571E]'
              }`}
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="ml-2 px-5 py-2.5 bg-[#C8571E] text-white text-[13px] font-medium tracking-wide rounded-full transition-all duration-200 hover:bg-[#b04918] hover:shadow-md"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Book Consultation
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpen(o => !o)}
          className="md:hidden p-2 text-[#2B2A28]"
          aria-label="Toggle menu"
        >
          {open ? (
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <line x1="4" y1="4" x2="18" y2="18" stroke="#2B2A28" strokeWidth="1.5"/>
              <line x1="18" y1="4" x2="4" y2="18" stroke="#2B2A28" strokeWidth="1.5"/>
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <line x1="3" y1="7" x2="19" y2="7" stroke="#2B2A28" strokeWidth="1.5"/>
              <line x1="3" y1="11" x2="19" y2="11" stroke="#2B2A28" strokeWidth="1.5"/>
              <line x1="3" y1="15" x2="19" y2="15" stroke="#2B2A28" strokeWidth="1.5"/>
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#FAF8F5] border-t border-[#C9C6BE]/40 px-6 py-6 flex flex-col gap-5">
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`text-[15px] font-medium ${pathname === l.href ? 'text-[#C8571E]' : 'text-[#2B2A28]'}`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-2 inline-block px-6 py-3 bg-[#C8571E] text-white text-[14px] font-medium rounded-full text-center"
          >
            Book Consultation
          </Link>
        </div>
      )}
    </header>
  )
}

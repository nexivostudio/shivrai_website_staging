"use client"

import Link from 'next/link'
import { useState } from 'react'

const allProjects = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=700&h=500&fit=crop&auto=format',
    title: 'The Deshpande Residence',
    category: 'Residential',
    serviceType: 'Turnkey',
    location: 'Kolhapur',
    year: 2024,
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&h=500&fit=crop&auto=format',
    title: 'Café Mitti',
    category: 'Commercial',
    serviceType: 'Interior Design',
    location: 'Sangli',
    year: 2024,
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=700&h=500&fit=crop&auto=format',
    title: 'Kulkarni Heritage Bungalow',
    category: 'Residential',
    serviceType: 'Turnkey',
    location: 'Kolhapur',
    year: 2023,
  },
  {
    id: '4',
    image: 'https://images.unsplash.com/photo-1556742400-b5b7c512de09?w=700&h=500&fit=crop&auto=format',
    title: 'Studio Anvil — Architect\'s Office',
    category: 'Commercial',
    serviceType: 'Interior Design',
    location: 'Pune',
    year: 2023,
  },
  {
    id: '5',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=700&h=500&fit=crop&auto=format',
    title: 'The Joshi Family Home',
    category: 'Residential',
    serviceType: 'Design Only',
    location: 'Satara',
    year: 2024,
  },
  {
    id: '6',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&h=500&fit=crop&auto=format',
    title: 'Verdant Garden — Villa Landscape',
    category: 'Landscape',
    serviceType: 'Landscape',
    location: 'Kolhapur',
    year: 2024,
  },
]

const categories = ['All', 'Residential', 'Commercial', 'Landscape']
const locations = ['All Locations', 'Kolhapur', 'Sangli', 'Pune', 'Satara']
const serviceTypes = ['All Services', 'Turnkey', 'Interior Design', 'Design Only', 'Landscape']

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeLocation, setActiveLocation] = useState('All Locations')
  const [activeService, setActiveService] = useState('All Services')

  const filtered = allProjects.filter(p => {
    const catOk = activeCategory === 'All' || p.category === activeCategory
    const locOk = activeLocation === 'All Locations' || p.location === activeLocation
    const svcOk = activeService === 'All Services' || p.serviceType === activeService
    return catOk && locOk && svcOk
  })

  return (
    <main className="min-h-screen bg-[#FAF8F5]">
      {/* Page header */}
      <div className="bg-[#2B2A28] py-20 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto">
          <p
            className="text-[#C8571E] uppercase tracking-[0.2em] text-[11px] mb-3"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
          >
            Our Portfolio
          </p>
          <h1
            className="text-[#FAF8F5] text-4xl md:text-5xl"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}
          >
            Projects &amp; <em>Case Studies</em>
          </h1>
        </div>
      </div>

      {/* Filter bar */}
      <div className="sticky top-[72px] z-40 bg-[#FAF8F5] border-b border-[#C9C6BE]/50 py-4 px-6 md:px-12" style={{ boxShadow: '0 2px 12px rgba(43,42,40,0.05)' }}>
        <div className="max-w-[1440px] mx-auto flex flex-wrap gap-3 items-center">
          {/* Category pills */}
          <div className="flex gap-2 flex-wrap">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setActiveCategory(c)}
                className={`px-4 py-1.5 rounded-full text-[12px] font-medium transition-all ${
                  activeCategory === c
                    ? 'bg-[#C8571E] text-white'
                    : 'bg-white border border-[#C9C6BE] text-[#2B2A28] hover:border-[#C8571E] hover:text-[#C8571E]'
                }`}
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="h-5 w-px bg-[#C9C6BE] hidden md:block" />
          {/* Location select */}
          <select
            value={activeLocation}
            onChange={e => setActiveLocation(e.target.value)}
            className="px-4 py-1.5 rounded-full text-[12px] font-medium border border-[#C9C6BE] bg-white text-[#2B2A28] outline-none cursor-pointer"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            {locations.map(l => <option key={l}>{l}</option>)}
          </select>
          {/* Service select */}
          <select
            value={activeService}
            onChange={e => setActiveService(e.target.value)}
            className="px-4 py-1.5 rounded-full text-[12px] font-medium border border-[#C9C6BE] bg-white text-[#2B2A28] outline-none cursor-pointer"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            {serviceTypes.map(s => <option key={s}>{s}</option>)}
          </select>
          <span className="text-[#C9C6BE] text-[12px] ml-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
            {filtered.length} project{filtered.length !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16">
        {filtered.length === 0 ? (
          <div className="py-32 text-center">
            <p className="text-[#C9C6BE] text-[15px]" style={{ fontFamily: 'Inter, sans-serif' }}>
              No projects match the selected filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map(p => (
              <Link
                key={p.id}
                href={`/projects/${p.id}`}
                className="group block rounded-2xl overflow-hidden bg-white hover:shadow-xl transition-all duration-300"
                style={{ boxShadow: '0 1px 12px rgba(43,42,40,0.06)' }}
              >
                <div className="relative overflow-hidden h-[260px] bg-[#C9C6BE]">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-104"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1 bg-white/90 text-[#C8571E] text-[11px] font-medium rounded-full">
                      {p.category}
                    </span>
                    <span className="px-3 py-1 bg-white/90 text-[#2B2A28] text-[11px] font-medium rounded-full">
                      {p.serviceType}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3
                    className="text-[#2B2A28] text-[18px] mb-1.5 group-hover:text-[#C8571E] transition-colors"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}
                  >
                    {p.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <p className="text-[#C9C6BE] text-[13px]" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {p.location}
                    </p>
                    <p className="text-[#C9C6BE] text-[12px]" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {p.year}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

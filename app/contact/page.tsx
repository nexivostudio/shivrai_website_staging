"use client"

import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    projectType: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const inputCls = "w-full px-4 py-3 bg-white border border-[#C9C6BE] rounded-xl text-[14px] text-[#2B2A28] placeholder:text-[#C9C6BE] focus:outline-none focus:border-[#C8571E] focus:ring-1 focus:ring-[#C8571E]/20 transition-all"

  return (
    <main className="min-h-screen bg-[#FAF8F5]">
      {/* Header */}
      <div className="bg-[#2B2A28] py-20 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto">
          <p
            className="text-[#C8571E] uppercase tracking-[0.2em] text-[11px] mb-3"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
          >
            Let&rsquo;s Connect
          </p>
          <h1
            className="text-[#FAF8F5] text-4xl md:text-5xl"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}
          >
            Book a <em>Consultation</em>
          </h1>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16">
        <div className="grid lg:grid-cols-2 gap-14">
          {/* Form */}
          <div>
            {submitted ? (
              <div className="bg-white rounded-2xl p-10 text-center" style={{ boxShadow: '0 1px 20px rgba(43,42,40,0.07)' }}>
                <div className="w-14 h-14 rounded-full bg-[#C8571E]/10 flex items-center justify-center mx-auto mb-5">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M4 12l5 5L20 7" stroke="#C8571E" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
                <h2
                  className="text-[#2B2A28] text-2xl mb-3"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}
                >
                  Thank You!
                </h2>
                <p className="text-[#2B2A28]/70 text-[14px] leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                  We&rsquo;ve received your enquiry and will reach out within 24 hours to schedule your consultation.
                </p>
              </div>
            ) : (
              <div>
                <h2
                  className="text-[#2B2A28] text-2xl mb-2"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}
                >
                  Tell Us About Your Project
                </h2>
                <p className="text-[#2B2A28]/60 text-[13px] mb-8" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Fill in the form below and we&rsquo;ll be in touch within 24 hours.
                </p>
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[11px] uppercase tracking-[0.15em] text-[#2B2A28]/60 font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                        Full Name *
                      </label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        required
                        className={inputCls}
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[11px] uppercase tracking-[0.15em] text-[#2B2A28]/60 font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                        Phone *
                      </label>
                      <input
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        type="tel"
                        required
                        className={inputCls}
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] uppercase tracking-[0.15em] text-[#2B2A28]/60 font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Email Address *
                    </label>
                    <input
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      type="email"
                      required
                      className={inputCls}
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] uppercase tracking-[0.15em] text-[#2B2A28]/60 font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Project Type
                    </label>
                    <select
                      name="projectType"
                      value={form.projectType}
                      onChange={handleChange}
                      className={inputCls}
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      <option value="">Select a project type</option>
                      <option>Residential Interior Design</option>
                      <option>Commercial Interior Design</option>
                      <option>Turnkey Interior Project</option>
                      <option>Landscape Design</option>
                      <option>Modular Kitchen</option>
                      <option>3D Visualization Only</option>
                      <option>Space Planning &amp; Layout</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] uppercase tracking-[0.15em] text-[#2B2A28]/60 font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your space, timeline, and any specific requirements..."
                      rows={5}
                      className={inputCls + ' resize-none'}
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#C8571E] text-white text-[14px] font-semibold rounded-full tracking-wide hover:bg-[#b04918] transition-colors mt-1"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    Send Message
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Right: map + contact info */}
          <div className="flex flex-col gap-8">
            {/* Map placeholder */}
            <div
              className="rounded-2xl overflow-hidden h-[280px] bg-[#C9C6BE]/30 border border-[#C9C6BE]/40 flex items-center justify-center relative"
            >
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&h=400&fit=crop&auto=format"
                alt="Kolhapur map area"
                className="absolute inset-0 w-full h-full object-cover opacity-40"
              />
              <div className="relative z-10 text-center">
                <div className="w-10 h-10 rounded-full bg-[#C8571E] flex items-center justify-center mx-auto mb-3">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M9 1.5C6.5 1.5 4.5 3.5 4.5 6C4.5 9.5 9 16.5 9 16.5C9 16.5 13.5 9.5 13.5 6C13.5 3.5 11.5 1.5 9 1.5Z" fill="white"/>
                    <circle cx="9" cy="6" r="1.5" fill="#C8571E"/>
                  </svg>
                </div>
                <p className="text-[#2B2A28] text-[14px] font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>Kolhapur, Maharashtra</p>
                <p className="text-[#2B2A28]/60 text-[12px]">Studio location</p>
              </div>
            </div>

            {/* Contact details */}
            <div className="bg-white rounded-2xl p-7 flex flex-col gap-5" style={{ boxShadow: '0 1px 20px rgba(43,42,40,0.07)' }}>
              <h3
                className="text-[#2B2A28] text-[18px] mb-1"
                style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}
              >
                Get in Touch Directly
              </h3>

              {[
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <path d="M14 12c-.5 0-1.5.5-2 1-3-1.5-5.5-4.5-6-6 .5-.5 1-1.5 1-2L5.5 3H3C2.5 3 2 3.5 2 4c0 7.5 6.5 13 14 13 .5 0 1-.5 1-1v-2.5L14 12z" stroke="#C8571E" strokeWidth="1"/>
                    </svg>
                  ),
                  label: 'Phone',
                  value: '+91 98765 43210',
                  href: 'tel:+919876543210',
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <rect x="2" y="3" width="14" height="12" rx="1" stroke="#C8571E" strokeWidth="1"/>
                      <path d="M2 5l7 5 7-5" stroke="#C8571E" strokeWidth="1"/>
                    </svg>
                  ),
                  label: 'Email',
                  value: 'hello@shivrai.in',
                  href: 'mailto:hello@shivrai.in',
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <rect x="2" y="2" width="14" height="14" rx="4" stroke="#C8571E" strokeWidth="1"/>
                      <circle cx="9" cy="9" r="3" stroke="#C8571E" strokeWidth="1"/>
                      <circle cx="13" cy="5" r="0.8" fill="#C8571E"/>
                    </svg>
                  ),
                  label: 'Instagram',
                  value: '@shivrai_design',
                  href: '#',
                },
              ].map(item => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-9 h-9 rounded-full bg-[#C8571E]/10 flex items-center justify-center shrink-0 group-hover:bg-[#C8571E]/20 transition-colors">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-[#C9C6BE] text-[10px] uppercase tracking-[0.15em]" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {item.label}
                    </p>
                    <p className="text-[#2B2A28] text-[14px] group-hover:text-[#C8571E] transition-colors" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {item.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Response time note */}
            <div className="flex items-start gap-3 px-5 py-4 bg-[#C8571E]/8 rounded-xl border border-[#C8571E]/15">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="shrink-0 mt-0.5">
                <circle cx="9" cy="9" r="7" stroke="#C8571E" strokeWidth="1"/>
                <path d="M9 5v4l2.5 2.5" stroke="#C8571E" strokeWidth="1" strokeLinecap="round"/>
              </svg>
              <p className="text-[#2B2A28] text-[13px] leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                We respond to all enquiries within <strong>24 hours</strong>, Monday–Saturday, 9 AM – 6 PM IST.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile floating buttons */}
      <div className="fixed bottom-6 right-4 flex flex-col gap-3 md:hidden z-50">
        <a
          href="https://wa.me/919876543210"
          className="flex items-center gap-2 px-4 py-2.5 bg-[#25D366] text-white text-[13px] font-medium rounded-full shadow-lg"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M9 1C4.58 1 1 4.58 1 9c0 1.42.37 2.75 1.02 3.91L1 17l4.21-1.1A8 8 0 009 17c4.42 0 8-3.58 8-8s-3.58-8-8-8z" fill="white" fillOpacity="0.3" stroke="white" strokeWidth="0.8"/>
            <path d="M12.5 10.5c-.2-.1-1.2-.6-1.4-.7-.2-.1-.3-.1-.4.1l-.6.7c-.1.1-.2.1-.4 0-.9-.4-1.5-1-2-1.8-.1-.2 0-.3.1-.4l.3-.4c.1-.1.1-.2.1-.3L8 6.8c-.1-.2-.2-.3-.4-.3H7c-.1 0-.3.1-.5.3-.5.5-.8 1.1-.8 1.7 0 .7.3 1.4.9 2.1.5.7 1.6 2.1 3.4 2.9.5.2.9.3 1.2.4.5.1 1 .1 1.4 0 .4-.1.8-.4 1.1-.7.2-.3.2-.6.1-.8-.1-.1-.3-.2-.4-.2z" fill="white"/>
          </svg>
          WhatsApp
        </a>
        <a
          href="tel:+919876543210"
          className="flex items-center gap-2 px-4 py-2.5 bg-[#C8571E] text-white text-[13px] font-medium rounded-full shadow-lg"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M12 10.5c-.5 0-1.5.5-2 1-3-1.5-5-4-5.5-5.5.5-.5 1-1.5 1-2L4 2H2C1.5 2 1 2.5 1 3c0 6.5 5.5 12 12 12 .5 0 1-.5 1-1v-2l-2-1.5z" stroke="white" strokeWidth="1"/>
          </svg>
          Call Now
        </a>
      </div>
    </main>
  )
}

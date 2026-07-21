"use client"

import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-[#2B2A28] text-[#FAF8F5]">
      {/* CTA band */}
      <div className="bg-[#C8571E] py-16 px-6 text-center">
        <p
          className="text-white/70 uppercase tracking-[0.2em] text-[11px] mb-3"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          Ready to transform your space?
        </p>
        <h2
          className="text-white text-3xl md:text-4xl mb-6"
          style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}
        >
          Let&rsquo;s Design Something Beautiful Together
        </h2>
        <Link
          href="/contact"
          className="inline-block px-8 py-3.5 bg-white text-[#C8571E] text-[14px] font-semibold rounded-full tracking-wide hover:bg-[#FAF8F5] transition-colors"
        >
          Book Your Consultation
        </Link>
      </div>

      {/* Main footer */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-4">
              <span
                className="text-[#C8571E] block"
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: '26px',
                  fontWeight: 700,
                }}
              >
                शिवराई
              </span>
              <span
                className="text-[#C9C6BE] uppercase tracking-[0.18em]"
                style={{ fontFamily: 'Inter, sans-serif', fontSize: '9px', fontWeight: 500 }}
              >
                Interior &amp; Landscape
              </span>
            </div>
            <p className="text-[#C9C6BE] text-[13px] leading-relaxed">
              Boutique design studio crafting timeless interiors and landscapes in Kolhapur and beyond.
            </p>
          </div>

          {/* Pages */}
          <div>
            <h4
              className="text-[#FAF8F5] text-[11px] uppercase tracking-[0.2em] mb-5"
              style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600 }}
            >
              Pages
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                ['Home', '/'],
                ['About', '/about'],
                ['Services', '/services'],
                ['Projects', '/projects'],
                ['Contact', '/contact'],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
  href={href}
  className="text-[#C9C6BE] text-[13px] hover:text-[#C8571E] transition-colors"
>
  {label}
</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4
              className="text-[#FAF8F5] text-[11px] uppercase tracking-[0.2em] mb-5"
              style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600 }}
            >
              Services
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                'Residential Interior',
                'Commercial Interior',
                'Turnkey Projects',
                'Landscape Design',
                'Modular Kitchen',
                '3D Visualization',
              ].map(s => (
                <li key={s}>
                  <Link
  href="/services"
  className="text-[#C9C6BE] text-[13px] hover:text-[#C8571E] transition-colors"
>
  {s}
</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-[#FAF8F5] text-[11px] uppercase tracking-[0.2em] mb-5"
              style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600 }}
            >
              Contact
            </h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="mt-0.5 shrink-0">
                  <path d="M8 1.5C5.5 1.5 3.5 3.5 3.5 6C3.5 9.5 8 14.5 8 14.5C8 14.5 12.5 9.5 12.5 6C12.5 3.5 10.5 1.5 8 1.5Z" stroke="#C8571E" strokeWidth="1"/>
                  <circle cx="8" cy="6" r="1.5" stroke="#C8571E" strokeWidth="1"/>
                </svg>
                <span className="text-[#C9C6BE] text-[13px] leading-relaxed">Kolhapur, Maharashtra, India</span>
              </li>
              <li className="flex items-center gap-3">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
                  <path d="M3 3.5h10a.5.5 0 01.5.5v8a.5.5 0 01-.5.5H3a.5.5 0 01-.5-.5V4a.5.5 0 01.5-.5z" stroke="#C8571E" strokeWidth="1"/>
                  <path d="M2.5 4l5.5 4 5.5-4" stroke="#C8571E" strokeWidth="1"/>
                </svg>
                <a href="mailto:hello@shivrai.in" className="text-[#C9C6BE] text-[13px] hover:text-[#C8571E] transition-colors">
                  hello@shivrai.in
                </a>
              </li>
              <li className="flex items-center gap-3">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
                  <path d="M12 10.5c-.5 0-1.5.5-2 1-3-1.5-5-4-5.5-5.5.5-.5 1-1.5 1-2L4 2H2C1.5 2 1 2.5 1 3c0 6.5 5.5 12 12 12 .5 0 1-.5 1-1v-2l-2-1.5z" stroke="#C8571E" strokeWidth="1"/>
                </svg>
                <a href="tel:+919876543210" className="text-[#C9C6BE] text-[13px] hover:text-[#C8571E] transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-3">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
                  <rect x="2" y="2" width="12" height="12" rx="3" stroke="#C8571E" strokeWidth="1"/>
                  <circle cx="8" cy="8" r="2.5" stroke="#C8571E" strokeWidth="1"/>
                  <circle cx="11.5" cy="4.5" r="0.5" fill="#C8571E"/>
                </svg>
                <a href="#" className="text-[#C9C6BE] text-[13px] hover:text-[#C8571E] transition-colors">
                  @shivrai_design
                </a>
              </li>
            </ul>

            {/* Service areas */}
            <div className="mt-6">
              <h5
                className="text-[#FAF8F5] text-[11px] uppercase tracking-[0.2em] mb-2"
                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600 }}
              >
                Service Areas
              </h5>
              <p className="text-[#C9C6BE] text-[12px] leading-relaxed">
                Kolhapur · Sangli · Satara · Pune · Mumbai
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#C9C6BE]/60 text-[12px]">
            © 2024 Shivrai Interior &amp; Landscape Designer. All rights reserved.
          </p>
          <p className="text-[#C9C6BE]/60 text-[12px]">Designed with care in Kolhapur, India.</p>
        </div>
      </div>
    </footer>
  )
}

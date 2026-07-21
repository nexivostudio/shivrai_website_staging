import Link from 'next/link'

const credentials = [
  'Deccan College of Interior Design, Kolhapur — 2023–2024',
  'Certified Interior Design Professional',
  'Member, Institute of Indian Interior Designers (IIID)',
]

const values = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" stroke="#C8571E" strokeWidth="1"/>
        <path d="M8 12c0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 4-4 4-4-1.8-4-4z" stroke="#C8571E" strokeWidth="1" fill="none"/>
        <circle cx="12" cy="12" r="1.5" fill="#C8571E"/>
      </svg>
    ),
    title: 'Rooted in Place',
    desc: "We design with Kolhapur's craft traditions, light quality and culture as living ingredients — not as references.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M5 19l4-8 6 4 4-10" stroke="#C8571E" strokeWidth="1" strokeLinecap="round" fill="none"/>
      </svg>
    ),
    title: 'Honest Design',
    desc: 'We present transparent timelines, realistic budgets, and clear options — never oversell a vision we cannot deliver.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="2" stroke="#C8571E" strokeWidth="1" fill="none"/>
        <path d="M8 12l3 3 5-5" stroke="#C8571E" strokeWidth="1" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Craft-First',
    desc: 'Every material, finish and detail is chosen with intention. We believe the quality of a space lives in the things you touch.',
  },
]

export default function About() {
  return (
    <main className="min-h-screen bg-[#FAF8F5]">
      {/* Header */}
      <div className="bg-[#2B2A28] py-20 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto">
          <p
            className="text-[#C8571E] uppercase tracking-[0.2em] text-[11px] mb-3"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
          >
            The Studio
          </p>
          <h1
            className="text-[#FAF8F5] text-4xl md:text-5xl"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}
          >
            About <em>Shivrai</em>
          </h1>
        </div>
      </div>

      {/* Founder section — alternating */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 py-20">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Photo */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden h-[480px] md:h-[560px] bg-[#C9C6BE]">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=700&h=800&fit=crop&auto=format"
                alt="ID. Dnyaneshwari Borage, Founder of Shivrai Interior & Landscape"
                className="w-full h-full object-cover"
              />
              {/* Decorative frame offset */}
              <div
                className="absolute -bottom-4 -right-4 w-full h-full rounded-2xl border border-[#C8571E]/25 -z-10"
                style={{ maxWidth: 'calc(100% - 16px)', maxHeight: 'calc(100% - 16px)' }}
              />
            </div>
            {/* Credential badge */}
            <div className="absolute bottom-6 left-6 bg-white rounded-xl px-5 py-4 max-w-[280px]" style={{ boxShadow: '0 4px 24px rgba(43,42,40,0.12)' }}>
              <p
                className="text-[#C8571E] text-[10px] uppercase tracking-[0.15em] mb-1"
                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600 }}
              >
                Education
              </p>
              <p className="text-[#2B2A28] text-[13px] leading-snug" style={{ fontFamily: 'Inter, sans-serif' }}>
                Deccan College of Interior Design, Kolhapur
              </p>
              <p className="text-[#C9C6BE] text-[12px] mt-0.5">2023–2024</p>
            </div>
          </div>

          {/* Bio */}
          <div>
            <p
              className="text-[#C8571E] uppercase tracking-[0.2em] text-[11px] mb-4"
              style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
            >
              Meet the Designer
            </p>

            <h3
  className="text-[#2B2A28] text-xl md:text-2xl mb-2"
  style={{
    fontFamily: "'Playfair Display', Georgia, serif",
    fontWeight: 500,
  }}
>
  ID. Dnyaneshwari Borage
</h3>
            <h2
              className="text-[#2B2A28] text-3xl md:text-4xl mb-6"
              style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}
            >
              Designing with Intention,
              <br />
              <em>Every Single Time</em>
            </h2>
            <div className="flex flex-col gap-4">
              <p className="text-[#2B2A28]/80 text-[15px] leading-[1.85]" style={{ fontFamily: 'Inter, sans-serif' }}>
                Shivrai was founded with a singular belief: that the spaces we inhabit shape the lives we lead. Growing up in Kolhapur — a city known for its temples, textiles and the warmth of its people — Dnyaneshwari developed an intuitive understanding of how heritage and modernity can coexist beautifully.
              </p>
              <p className="text-[#2B2A28]/80 text-[15px] leading-[1.85]" style={{ fontFamily: 'Inter, sans-serif' }}>
                After completing her interior design programme at Deccan College of Interior Design, the studio was established with a focus on boutique residential and commercial interiors across Kolhapur, Sangli, Satara and beyond. Each project is approached as a collaboration — deeply listening to how clients actually live, before picking up a pencil.
              </p>
              <p className="text-[#2B2A28]/80 text-[15px] leading-[1.85]" style={{ fontFamily: 'Inter, sans-serif' }}>
                Shivrai's work has been described as "warm modernism with a Deccan soul" — spaces that feel current without being cold, and rooted without being backward-looking.
              </p>
            </div>
            <div className="flex flex-col gap-2 mt-8">
              {credentials.map(c => (
                <div key={c} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#C8571E] shrink-0" />
                  <span className="text-[#2B2A28]/70 text-[13px]" style={{ fontFamily: 'Inter, sans-serif' }}>{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy pull-quote */}
      <section className="bg-[#C9C6BE] py-20 px-6 md:px-12">
        <div className="max-w-[900px] mx-auto text-center">
          <svg width="40" height="28" viewBox="0 0 40 28" fill="none" className="mx-auto mb-8">
            <path d="M0 28V16C0 7 4.5 2 13 0l2.5 4.5C9.5 6.5 7 9.5 7 14h6v14H0zm21 0V16C21 7 25.5 2 34 0l2.5 4.5C30.5 6.5 28 9.5 28 14h6v14H21z" fill="#C8571E" opacity="0.3"/>
          </svg>
          <blockquote
            className="text-[#2B2A28] text-2xl md:text-3xl leading-[1.5] italic mb-8"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 400 }}
          >
            "A well-designed space doesn't announce itself loudly. It simply makes you feel at home the moment you step in — and you can never quite explain why."
          </blockquote>
         <p
  className="text-[#2B2A28]/70 text-[13px] uppercase tracking-[0.2em]"
  style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
>
  — ID. Dnyaneshwari Borage
  <br />
  Founder &amp; Principal Interior Designer, Shivrai Interior &amp; Landscape
</p>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 py-20">
        <div className="text-center mb-14">
          <p
            className="text-[#C8571E] uppercase tracking-[0.2em] text-[11px] mb-3"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
          >
            Our Principles
          </p>
          <h2
            className="text-[#2B2A28] text-3xl md:text-4xl"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}
          >
            What We Stand For
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-7">
          {values.map(v => (
            <div key={v.title} className="p-8 bg-white rounded-2xl border border-[#C9C6BE]/30 hover:shadow-md transition-all duration-300">
              <div className="w-10 h-10 rounded-full bg-[#C8571E]/10 flex items-center justify-center mb-5">
                {v.icon}
              </div>
              <h3
                className="text-[#2B2A28] text-[18px] mb-3"
                style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}
              >
                {v.title}
              </h3>
              <p className="text-[#2B2A28]/70 text-[14px] leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                {v.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Studio stats */}
        <div className="mt-14 py-12 px-8 bg-[#2B2A28] rounded-2xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: '30+', label: 'Projects Completed' },
              { num: '5', label: 'Cities Served' },
              { num: '2', label: 'Years of Practice' },
              { num: '100%', label: 'Client Satisfaction' },
            ].map(stat => (
              <div key={stat.label}>
                <p
                  className="text-[#C8571E] text-3xl md:text-4xl mb-2"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}
                >
                  {stat.num}
                </p>
                <p className="text-[#C9C6BE] text-[12px] uppercase tracking-[0.15em]" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-14 text-center">
          <h3
            className="text-[#2B2A28] text-2xl mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}
          >
            Ready to Start Your Project?
          </h3>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-block px-7 py-3.5 bg-[#C8571E] text-white text-[14px] font-medium rounded-full hover:bg-[#b04918] transition-colors"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Book Consultation
            </Link>
            <Link
              href="/projects"
              className="inline-block px-7 py-3.5 border border-[#C9C6BE] text-[#2B2A28] text-[14px] font-medium rounded-full hover:border-[#C8571E] hover:text-[#C8571E] transition-colors"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              See Our Work
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

import Link from 'next/link'

const services = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M4 28V12L16 4l12 8v16H4z" stroke="#C8571E" strokeWidth="1.2" fill="none"/>
        <rect x="12" y="18" width="8" height="10" stroke="#C8571E" strokeWidth="1" fill="none"/>
        <rect x="8" y="14" width="5" height="5" stroke="#C8571E" strokeWidth="1" fill="none"/>
        <rect x="19" y="14" width="5" height="5" stroke="#C8571E" strokeWidth="1" fill="none"/>
      </svg>
    ),
    title: 'Residential Interior',
    desc: 'Homes that breathe your personality',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="3" y="8" width="26" height="20" stroke="#C8571E" strokeWidth="1.2" fill="none"/>
        <line x1="3" y1="14" x2="29" y2="14" stroke="#C8571E" strokeWidth="1"/>
        <line x1="16" y1="8" x2="16" y2="28" stroke="#C8571E" strokeWidth="1"/>
        <path d="M8 4h16v4H8z" stroke="#C8571E" strokeWidth="1" fill="none"/>
      </svg>
    ),
    title: 'Commercial Design',
    desc: 'Spaces that elevate your brand',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M6 26V10l10-7 10 7v16" stroke="#C8571E" strokeWidth="1.2" fill="none"/>
        <path d="M10 26v-8h12v8" stroke="#C8571E" strokeWidth="1" fill="none"/>
        <circle cx="16" cy="13" r="3" stroke="#C8571E" strokeWidth="1" fill="none"/>
      </svg>
    ),
    title: 'Turnkey Projects',
    desc: 'Complete execution from concept to handover',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M4 24c4-8 10-14 16-14s10 4 8 10" stroke="#C8571E" strokeWidth="1.2" fill="none"/>
        <path d="M10 20c2-4 5-6 8-5" stroke="#C8571E" strokeWidth="1" fill="none"/>
        <path d="M2 26h28" stroke="#C8571E" strokeWidth="1"/>
        <path d="M20 16c0 0 3-5 6-4" stroke="#C8571E" strokeWidth="1" fill="none"/>
      </svg>
    ),
    title: 'Landscape Design',
    desc: 'Gardens and outdoors reimagined',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="5" y="6" width="22" height="20" rx="1" stroke="#C8571E" strokeWidth="1.2" fill="none"/>
        <line x1="5" y1="12" x2="27" y2="12" stroke="#C8571E" strokeWidth="1"/>
        <rect x="9" y="16" width="6" height="6" stroke="#C8571E" strokeWidth="1" fill="none"/>
        <rect x="17" y="16" width="6" height="6" stroke="#C8571E" strokeWidth="1" fill="none"/>
      </svg>
    ),
    title: '3D Visualization',
    desc: 'See your space before it exists',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M8 26V12" stroke="#C8571E" strokeWidth="1.2"/>
        <path d="M5 6 Q8 3 11 6" stroke="#C8571E" strokeWidth="1.2" fill="none"/>
        <path d="M6 6 L10 6" stroke="#C8571E" strokeWidth="1.2"/>
        <path d="M8 12 Q14 9 20 12 Q26 9 28 14" stroke="#C8571E" strokeWidth="1.2" fill="none"/>
        <line x1="4" y1="26" x2="28" y2="26" stroke="#C8571E" strokeWidth="1"/>
      </svg>
    ),
    title: 'Modular Kitchen',
    desc: 'Functional kitchens, beautiful finishes',
  },
]

const projects = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=700&h=500&fit=crop&auto=format',
    title: 'The Deshpande Residence',
    category: 'Residential',
    location: 'Kolhapur',
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&h=500&fit=crop&auto=format',
    title: 'Café Mitti',
    category: 'Commercial',
    location: 'Sangli',
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=700&h=500&fit=crop&auto=format',
    title: 'Kulkarni Heritage Bungalow',
    category: 'Residential',
    location: 'Kolhapur',
  },
]

const testimonials = [
  {
    quote: "Shivrai transformed our house into a home that feels both contemporary and deeply rooted — like the best of both worlds had always lived here.",
    name: "Meera & Rahul Joshi",
    project: "Residential Interior, Kolhapur",
  },
]

const processSteps = [
  { num: '01', title: 'Discovery', desc: 'Understanding your vision, lifestyle and aspirations through a thorough consultation.' },
  { num: '02', title: 'Concept', desc: 'Mood boards, spatial concepts and initial design directions curated for your brief.' },
  { num: '03', title: 'Design', desc: 'Detailed 2D layouts, 3D visualizations and material palettes for your approval.' },
  { num: '04', title: 'Execution', desc: 'Expert coordination with craftsmen, vendors and contractors on site.' },
  { num: '05', title: 'Handover', desc: 'Final styling, punch-list walkthrough and your dream space delivered.' },
]

const whyChoose = [
  'Kolhapur-based studio with pan-Maharashtra reach',
  'Academic foundation from Deccan College of Interior Design',
  'Heritage sensibility meets contemporary execution',
  'Complete turnkey management — zero client hassle',
  'Transparent pricing with detailed project briefs',
  'Post-handover support and styling guidance',
]

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section className="relative h-[92vh] min-h-[600px] flex items-center overflow-hidden bg-[#2B2A28]">
        <img
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&h=1000&fit=crop&auto=format"
          alt="Elegant living room interior"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2B2A28]/80 via-[#2B2A28]/40 to-transparent" />
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-16 w-full">
          <div className="max-w-[620px]">
            <p
              className="text-[#C8571E] uppercase tracking-[0.25em] text-[11px] mb-5"
              style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
            >
              Kolhapur · Est. 2023
            </p>
            <h1
              className="text-[#FAF8F5] text-4xl md:text-5xl lg:text-[60px] leading-[1.1] mb-6"
              style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}
            >
              Designing Spaces.
              <br />
              <em>Defining Lifestyles.</em>
            </h1>
            <p
              className="text-[#FAF8F5]/75 text-[16px] leading-relaxed mb-10 max-w-[480px]"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              A boutique interior &amp; landscape studio crafting homes, offices and gardens that carry a sense of place — rooted in Maharashtra, refined for the modern life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-block px-7 py-3.5 bg-[#C8571E] text-white text-[14px] font-medium rounded-full tracking-wide hover:bg-[#b04918] transition-colors text-center"
              >
                Book Consultation
              </Link>
              <Link
                href="/projects"
                className="inline-block px-7 py-3.5 border border-white/50 text-white text-[14px] font-medium rounded-full tracking-wide hover:border-white transition-colors text-center"
              >
                View Projects
              </Link>
            </div>
          </div>
        </div>
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-white/40 text-[10px] uppercase tracking-[0.2em]" style={{ fontFamily: 'Inter, sans-serif' }}>Scroll</span>
          <div className="w-px h-8 bg-white/30" />
        </div>
      </section>

      {/* SERVICES SNAPSHOT */}
      <section className="py-24 px-6 md:px-12 bg-[#FAF8F5]">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
            <div>
              <p
                className="text-[#C8571E] uppercase tracking-[0.2em] text-[11px] mb-3"
                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
              >
                What We Do
              </p>
              <h2
                className="text-[#2B2A28] text-3xl md:text-4xl"
                style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}
              >
                Services Crafted for <em>Every Space</em>
              </h2>
            </div>
            <Link href="/services" className="text-[#C8571E] text-[13px] font-medium underline underline-offset-4 hover:text-[#b04918] transition-colors">
              See all services →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {services.map(s => (
              <div
                key={s.title}
                className="flex flex-col items-start gap-4 p-5 bg-white rounded-2xl border border-[#C9C6BE]/30 hover:border-[#C8571E]/30 hover:shadow-md transition-all duration-300 group"
              >
                <div className="group-hover:scale-105 transition-transform duration-300">{s.icon}</div>
                <div>
                  <h3
                    className="text-[#2B2A28] text-[14px] font-semibold mb-1 leading-snug"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {s.title}
                  </h3>
                  <p className="text-[#C9C6BE] text-[12px] leading-snug" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 px-6 md:px-12 bg-[#C9C6BE]/25">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p
                className="text-[#C8571E] uppercase tracking-[0.2em] text-[11px] mb-3"
                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
              >
                Why Shivrai
              </p>
              <h2
                className="text-[#2B2A28] text-3xl md:text-4xl mb-6"
                style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}
              >
                Rooted in Craft,
                <br />
                <em>Refined by Design</em>
              </h2>
              <p className="text-[#2B2A28]/70 text-[15px] leading-relaxed">
                We combine a formal design education with deep regional sensibility — understanding how Kolhapuri culture, climate, and craft traditions can enrich contemporary spaces.
              </p>
            </div>
            <ul className="flex flex-col gap-4">
              {whyChoose.map(item => (
                <li key={item} className="flex items-start gap-3">
                  <div className="mt-1 shrink-0 w-5 h-5 rounded-full bg-[#C8571E]/10 flex items-center justify-center">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5l2.5 2.5L8 3" stroke="#C8571E" strokeWidth="1.2" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <span className="text-[#2B2A28] text-[14px] leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="py-24 px-6 md:px-12 bg-[#FAF8F5]">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
            <div>
              <p
                className="text-[#C8571E] uppercase tracking-[0.2em] text-[11px] mb-3"
                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
              >
                Featured Work
              </p>
              <h2
                className="text-[#2B2A28] text-3xl md:text-4xl"
                style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}
              >
                Projects We&rsquo;re Proud Of
              </h2>
            </div>
            <Link href="/projects" className="text-[#C8571E] text-[13px] font-medium underline underline-offset-4 hover:text-[#b04918] transition-colors">
              View all projects →
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map(p => (
              <Link
                key={p.id}
                href={`/projects/${p.id}`}
                className="group block rounded-2xl overflow-hidden bg-[#C9C6BE]/20 hover:shadow-xl transition-all duration-400"
              >
                <div className="relative overflow-hidden h-[280px] bg-[#C9C6BE]">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 text-[#C8571E] text-[11px] font-medium rounded-full tracking-wide">
                      {p.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3
                    className="text-[#2B2A28] text-[18px] mb-1 group-hover:text-[#C8571E] transition-colors"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}
                  >
                    {p.title}
                  </h3>
                  <p className="text-[#C9C6BE] text-[13px]" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {p.location}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS TEASER */}
      <section id="process" className="py-24 px-6 md:px-12 bg-[#2B2A28]">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center mb-16">
            <p
              className="text-[#C8571E] uppercase tracking-[0.2em] text-[11px] mb-3"
              style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
            >
              How We Work
            </p>
            <h2
              className="text-[#FAF8F5] text-3xl md:text-4xl"
              style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}
            >
              Our Design Process
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-0 relative">
            {/* Connector line desktop */}
            <div className="hidden md:block absolute top-[22px] left-[10%] right-[10%] h-px bg-[#C8571E]/25" />
            {processSteps.map((step, i) => (
              <div key={step.num} className={`relative flex flex-col items-center text-center px-4 pb-8 md:pb-0 ${i < processSteps.length - 1 ? 'border-b md:border-b-0 border-white/10' : ''} pt-8 md:pt-0`}>
                <div className="relative z-10 w-11 h-11 rounded-full bg-[#C8571E] flex items-center justify-center mb-5">
                  <span
                    className="text-white text-[13px] font-semibold"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {step.num}
                  </span>
                </div>
                <h3
                  className="text-[#FAF8F5] text-[16px] mb-2"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}
                >
                  {step.title}
                </h3>
                <p className="text-[#C9C6BE] text-[12px] leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="py-24 px-6 md:px-12 bg-[#C9C6BE]">
        <div className="max-w-[900px] mx-auto text-center">
          <svg width="36" height="24" viewBox="0 0 36 24" fill="none" className="mx-auto mb-8">
            <path d="M0 24V14C0 6 4 2 12 0l2 4C9 5.5 7 8 7 12h5v12H0zm19 0V14C19 6 23 2 31 0l2 4c-5 1.5-7 4-7 8h5v12H19z" fill="#C8571E" opacity="0.35"/>
          </svg>
          {testimonials.map(t => (
            <div key={t.name}>
              <blockquote
                className="text-[#2B2A28] text-xl md:text-2xl leading-relaxed mb-8 italic"
                style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 400 }}
              >
                "{t.quote}"
              </blockquote>
              <div>
                <p
                  className="text-[#2B2A28] text-[14px] font-semibold"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {t.name}
                </p>
                <p className="text-[#2B2A28]/60 text-[12px] mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {t.project}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

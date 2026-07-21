import Link from 'next/link'


const serviceGroups = [
  {
    heading: 'Residential Interior Design',
    services: [
      {
        icon: (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path d="M3 24V10L14 3l11 7v14H3z" stroke="#C8571E" strokeWidth="1" fill="none"/>
            <rect x="10" y="16" width="8" height="8" stroke="#C8571E" strokeWidth="0.9" fill="none"/>
            <rect x="5" y="12" width="5" height="4" stroke="#C8571E" strokeWidth="0.9" fill="none"/>
            <rect x="18" y="12" width="5" height="4" stroke="#C8571E" strokeWidth="0.9" fill="none"/>
          </svg>
        ),
        title: 'Living Room Design',
        desc: 'Curated living spaces that balance beauty with everyday comfort.',
      },
      {
        icon: (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect x="3" y="10" width="22" height="14" rx="1" stroke="#C8571E" strokeWidth="1" fill="none"/>
            <path d="M7 10V8a7 7 0 0114 0v2" stroke="#C8571E" strokeWidth="1" fill="none"/>
            <rect x="11" y="14" width="6" height="6" rx="0.5" stroke="#C8571E" strokeWidth="0.9" fill="none"/>
          </svg>
        ),
        title: 'Bedroom Design',
        desc: 'Restful retreats designed for comfort and personal expression.',
      },
      {
        icon: (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect x="3" y="6" width="22" height="18" rx="1" stroke="#C8571E" strokeWidth="1" fill="none"/>
            <line x1="3" y1="13" x2="25" y2="13" stroke="#C8571E" strokeWidth="0.9"/>
            <rect x="6" y="16" width="7" height="5" rx="0.5" stroke="#C8571E" strokeWidth="0.9" fill="none"/>
            <rect x="15" y="16" width="7" height="5" rx="0.5" stroke="#C8571E" strokeWidth="0.9" fill="none"/>
          </svg>
        ),
        title: 'Modular Kitchen',
        desc: 'Functional, beautiful kitchens designed for the Indian home.',
      },
      {
        icon: (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path d="M5 22 Q5 16 10 14 Q14 12 18 14 Q23 16 23 22" stroke="#C8571E" strokeWidth="1" fill="none"/>
            <line x1="3" y1="22" x2="25" y2="22" stroke="#C8571E" strokeWidth="1"/>
            <path d="M12 14 Q12 8 14 6 Q16 8 16 14" stroke="#C8571E" strokeWidth="0.9" fill="none"/>
          </svg>
        ),
        title: 'Bathroom & Wet Areas',
        desc: 'Spa-like bathrooms with thoughtful material choices.',
      },
    ],
  },
  {
    heading: 'Commercial Interior Design',
    services: [
      {
        icon: (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect x="3" y="8" width="22" height="17" stroke="#C8571E" strokeWidth="1" fill="none"/>
            <line x1="3" y1="14" x2="25" y2="14" stroke="#C8571E" strokeWidth="0.9"/>
            <line x1="14" y1="8" x2="14" y2="25" stroke="#C8571E" strokeWidth="0.9"/>
            <rect x="6" y="4" width="16" height="4" stroke="#C8571E" strokeWidth="0.9" fill="none"/>
          </svg>
        ),
        title: 'Office Interiors',
        desc: 'Productive workspaces that reflect your brand values.',
      },
      {
        icon: (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path d="M5 24V10 Q14 5 23 10v14H5z" stroke="#C8571E" strokeWidth="1" fill="none"/>
            <rect x="9" y="15" width="10" height="9" rx="0.5" stroke="#C8571E" strokeWidth="0.9" fill="none"/>
            <path d="M9 12h10" stroke="#C8571E" strokeWidth="0.9"/>
          </svg>
        ),
        title: 'Retail & Hospitality',
        desc: 'Customer-facing spaces designed to convert and delight.',
      },
      {
        icon: (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <circle cx="14" cy="10" r="5" stroke="#C8571E" strokeWidth="1" fill="none"/>
            <path d="M6 25c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="#C8571E" strokeWidth="1" fill="none"/>
          </svg>
        ),
        title: 'Clinic & Wellness',
        desc: 'Calming, compliant healthcare environments.',
      },
    ],
  },
  {
    heading: 'Turnkey Interior Projects',
    services: [
      {
        icon: (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path d="M14 3L4 9v16h20V9L14 3z" stroke="#C8571E" strokeWidth="1" fill="none"/>
            <circle cx="14" cy="16" r="4" stroke="#C8571E" strokeWidth="0.9" fill="none"/>
            <path d="M12 16l1.5 1.5L17 13" stroke="#C8571E" strokeWidth="0.9" strokeLinecap="round"/>
          </svg>
        ),
        title: 'Full Turnkey Execution',
        desc: 'End-to-end design + build with zero client headache.',
      },
      {
        icon: (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect x="3" y="5" width="22" height="18" rx="1" stroke="#C8571E" strokeWidth="1" fill="none"/>
            <path d="M8 11h12M8 14h8M8 17h10" stroke="#C8571E" strokeWidth="0.9" strokeLinecap="round"/>
          </svg>
        ),
        title: 'Project Management',
        desc: 'Site supervision, vendor coordination and quality control.',
      },
      {
        icon: (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path d="M5 21L10 8l9 6 4-10" stroke="#C8571E" strokeWidth="1" strokeLinecap="round" fill="none"/>
            <circle cx="5" cy="21" r="2" stroke="#C8571E" strokeWidth="0.9"/>
            <circle cx="10" cy="8" r="2" stroke="#C8571E" strokeWidth="0.9"/>
            <circle cx="19" cy="14" r="2" stroke="#C8571E" strokeWidth="0.9"/>
            <circle cx="23" cy="4" r="2" stroke="#C8571E" strokeWidth="0.9"/>
          </svg>
        ),
        title: 'Renovation Design',
        desc: 'Transforming existing spaces with minimal disruption.',
      },
    ],
  },
  {
    heading: 'Design Only Services',
    services: [
      {
        icon: (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect x="4" y="4" width="20" height="20" rx="1" stroke="#C8571E" strokeWidth="1" fill="none"/>
            <line x1="4" y1="10" x2="24" y2="10" stroke="#C8571E" strokeWidth="0.9"/>
            <line x1="12" y1="10" x2="12" y2="24" stroke="#C8571E" strokeWidth="0.9"/>
            <path d="M7 15h3M7 18h3M15 15h5M15 18h3" stroke="#C8571E" strokeWidth="0.7" strokeLinecap="round"/>
          </svg>
        ),
        title: '2D Layout Planning',
        desc: 'Detailed floor plans and space planning drawings.',
      },
      {
        icon: (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path d="M4 20L14 6l10 14H4z" stroke="#C8571E" strokeWidth="1" fill="none"/>
            <path d="M9 20l5-8 5 8" stroke="#C8571E" strokeWidth="0.8" fill="none"/>
          </svg>
        ),
        title: '3D Visualization',
        desc: 'Photorealistic renders to experience your space before building.',
      },
      {
        icon: (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <circle cx="14" cy="14" r="10" stroke="#C8571E" strokeWidth="1" fill="none"/>
            <path d="M14 4 Q18 10 14 14 Q10 18 14 24" stroke="#C8571E" strokeWidth="0.9" fill="none"/>
            <path d="M4 14h20" stroke="#C8571E" strokeWidth="0.9"/>
          </svg>
        ),
        title: '3D Walkthrough',
        desc: 'Video walkthroughs for complete spatial immersion.',
      },
    ],
  },
  {
    heading: 'Specialized Services',
    services: [
      {
        icon: (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path d="M6 24c3-8 8-14 14-14s10 4 8 10" stroke="#C8571E" strokeWidth="1" fill="none"/>
            <path d="M10 20c2-4 5-6 8-5" stroke="#C8571E" strokeWidth="0.9" fill="none"/>
            <line x1="4" y1="24" x2="24" y2="24" stroke="#C8571E" strokeWidth="1"/>
          </svg>
        ),
        title: 'Landscape Design',
        desc: 'Garden and outdoor spaces designed with local flora.',
      },
      {
        icon: (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path d="M14 5L14 12" stroke="#C8571E" strokeWidth="1" strokeLinecap="round"/>
            <circle cx="14" cy="14" r="6" stroke="#C8571E" strokeWidth="1" fill="none"/>
            <path d="M6 14H2M22 14h4M14 22v4M8.5 8.5L5.5 5.5M19.5 8.5l3-3M8.5 19.5l-3 3M19.5 19.5l3 3" stroke="#C8571E" strokeWidth="0.8" strokeLinecap="round"/>
          </svg>
        ),
        title: 'Lighting Design',
        desc: 'Layered lighting schemes for mood and functionality.',
      },
      {
        icon: (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect x="4" y="10" width="8" height="12" stroke="#C8571E" strokeWidth="1" fill="none"/>
            <rect x="16" y="6" width="8" height="16" stroke="#C8571E" strokeWidth="1" fill="none"/>
            <line x1="2" y1="22" x2="26" y2="22" stroke="#C8571E" strokeWidth="1"/>
          </svg>
        ),
        title: 'Furniture Design',
        desc: 'Custom-designed bespoke furniture crafted in Kolhapur.',
      },
      {
        icon: (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <circle cx="8" cy="10" r="3" stroke="#C8571E" strokeWidth="1" fill="none"/>
            <circle cx="20" cy="10" r="3" stroke="#C8571E" strokeWidth="1" fill="none"/>
            <circle cx="14" cy="20" r="3" stroke="#C8571E" strokeWidth="1" fill="none"/>
            <path d="M11 10h6M11 12l-1 6M17 12l1 6" stroke="#C8571E" strokeWidth="0.8"/>
          </svg>
        ),
        title: 'Material Selection',
        desc: 'Curated material and finish palettes for every budget.',
      },
      {
        icon: (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect x="4" y="4" width="20" height="20" rx="2" stroke="#C8571E" strokeWidth="1" fill="none"/>
            <path d="M9 9h10M9 13h6M9 17h8" stroke="#C8571E" strokeWidth="0.9" strokeLinecap="round"/>
          </svg>
        ),
        title: 'Space Planning',
        desc: 'Optimal space utilization and ergonomic layout consulting.',
      },
    ],
  },
]

export default function Services() {
  return (
    <main className="min-h-screen bg-[#FAF8F5]">
      {/* Header */}
      <div className="bg-[#2B2A28] py-20 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto">
          <p
            className="text-[#C8571E] uppercase tracking-[0.2em] text-[11px] mb-3"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
          >
            What We Offer
          </p>
          <h1
            className="text-[#FAF8F5] text-4xl md:text-5xl"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}
          >
            Our <em>Services</em>
          </h1>
          <p className="text-[#C9C6BE] text-[15px] mt-4 max-w-[540px] leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
            From initial concept to final handover — we offer a full spectrum of interior and landscape design services, tailored to your space and budget.
          </p>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16">
        <div className="flex flex-col gap-20">
          {serviceGroups.map(group => (
            <section key={group.heading}>
              <div className="flex items-center gap-4 mb-10">
                <h2
                  className="text-[#2B2A28] text-2xl md:text-3xl"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}
                >
                  {group.heading}
                </h2>
                <div className="flex-1 h-px bg-[#C9C6BE]/50" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {group.services.map(service => (
                  <div
                    key={service.title}
                    className="flex flex-col gap-4 p-6 bg-white rounded-2xl border border-[#C9C6BE]/30 hover:border-[#C8571E]/30 hover:shadow-md transition-all duration-300 group"
                  >
                    <div className="group-hover:scale-105 transition-transform duration-300">
                      {service.icon}
                    </div>
                    <div>
                      <h3
                        className="text-[#2B2A28] text-[15px] font-semibold mb-1.5"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        {service.title}
                      </h3>
                      <p className="text-[#C9C6BE] text-[13px] leading-snug" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {service.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 py-14 px-8 bg-[#2B2A28] rounded-2xl text-center">
          <h3
            className="text-[#FAF8F5] text-2xl md:text-3xl mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}
          >
            Not Sure Which Service You Need?
          </h3>
          <p className="text-[#C9C6BE] text-[14px] mb-7 max-w-md mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
            Book a free 30-minute discovery call and we&rsquo;ll help you figure out the right approach for your space.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3.5 bg-[#C8571E] text-white text-[14px] font-medium rounded-full hover:bg-[#b04918] transition-colors"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Book Free Discovery Call
          </Link>
        </div>
      </div>
    </main>
  )
}

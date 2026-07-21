import Link from 'next/link'
import { notFound } from 'next/navigation'
import ProjectGallery from "@/app/projects/ProjectGallery";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}


const projectsData: Record<string, {
  title: string
  category: string
  location: string
  year: string
  size: string
  services: string[]
  description: string
  images: { src: string; alt: string }[]
}> = {
  '1': {
    title: 'The Deshpande Residence',
    category: 'Residential Interior',
    location: 'Kolhapur, Maharashtra',
    year: '2024',
    size: '2,800 sq ft',
    services: ['Full Interior Design', 'Modular Kitchen', 'Custom Furniture', 'Lighting Design', 'Material Selection'],
    description: `The Deshpande Residence is a study in measured elegance — a family home that anchors its identity in Kolhapur's rich craft traditions while embracing the spatial freedom of contemporary living.

We worked closely with the family over six months to build a palette that honours their heritage without pastiche. Warm Jaisalmer stone floors flow from the entrance into an open-plan living and dining, anchored by a custom teak sideboard. Handwoven Kolhapuri chappals inspired the textural treatment of the feature wall — a hand-plastered surface finished in a terracotta pigment wash that shifts beautifully through the day.

The kitchen features soft-close lacquered shutters in a deep sage green, offset by brass hardware and a Nero Marquina marble slab backsplash. Each bedroom was designed around a specific mood — the children's room full of colour and tactility, the master quiet and serene, lined in natural linen.`,
    images: [
      { src: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&h=800&fit=crop&auto=format', alt: 'Living room' },
      { src: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop&auto=format', alt: 'Dining area' },
      { src: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop&auto=format', alt: 'Kitchen' },
      { src: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=600&h=400&fit=crop&auto=format', alt: 'Master bedroom' },
      { src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop&auto=format', alt: 'Garden terrace' },
    ],
  },
  '2': {
    title: 'Café Mitti',
    category: 'Commercial Interior',
    location: 'Sangli, Maharashtra',
    year: '2024',
    size: '680 sq ft',
    services: ['Commercial Interior Design', 'Furniture Curation', 'Lighting Design', 'Signage'],
    description: `Café Mitti — named for the earthy scent of rain on dry soil — is a neighbourhood café in Sangli designed to feel like a living room you can linger in all day.

The brief was straightforward: warm, unfussy, and honest. We used a limited palette of raw concrete, reclaimed teak, and handthrown pottery to create a space that aged gracefully. Exposed brick walls were limewashed in a warm taupe, and a custom pendant arrangement of terracotta pots doubled as the lighting feature.

Banquette seating is upholstered in a woven jute fabric that references the agricultural heritage of the Sangli region. An open counter allows guests to watch the barista at work, and planting shelves divide the space without interrupting the light.`,
    images: [
      { src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=800&fit=crop&auto=format', alt: 'Café interior' },
      { src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&h=400&fit=crop&auto=format', alt: 'Counter area' },
      { src: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=600&h=400&fit=crop&auto=format', alt: 'Seating zone' },
    ],
  },
  '3': {
  title: 'Kulkarni Heritage Bungalow',
  category: 'Residential Interior',
  location: 'Kolhapur, Maharashtra',
  year: '2023',
  size: '4,200 sq ft',
  services: [
    'Turnkey Interior Design',
    'Heritage Restoration',
    'Custom Furniture',
    'Landscape Planning',
    'Lighting Design',
  ],
  description: `The Kulkarni Heritage Bungalow blends the timeless character of a century-old home with the comforts of contemporary living.

Original wooden columns, handcrafted ceilings and restored stone flooring were preserved to celebrate the home's history. New interventions were carefully integrated using natural teak, brass accents and lime plaster finishes to create a warm, elegant atmosphere.

Outdoor courtyards were redesigned to improve natural ventilation while landscaped gardens strengthened the connection between the architecture and its surroundings.`,
  images: [
    {
      src: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=1200&h=800&fit=crop&auto=format',
      alt: 'Exterior View',
    },
    {
      src: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&h=400&fit=crop&auto=format',
      alt: 'Living Area',
    },
    {
      src: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&h=400&fit=crop&auto=format',
      alt: 'Dining',
    },
    {
      src: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600&h=400&fit=crop&auto=format',
      alt: 'Kitchen',
    },
  ],
},
'4': {
  title: "Studio Anvil — Architect's Office",
  category: 'Commercial Interior',
  location: 'Pune, Maharashtra',
  year: '2023',
  size: '1,500 sq ft',
  services: [
    'Workspace Design',
    'Interior Design',
    'Furniture Design',
    'Lighting',
  ],
  description: `Studio Anvil was designed as a collaborative architectural workspace where creativity and functionality exist in balance.

Open workstations, natural lighting and minimalist materials establish a calm environment for designers while dedicated discussion zones encourage client interaction.

A restrained palette of concrete, oak and black steel creates a timeless professional atmosphere.`,
  images: [
    {
      src: 'https://images.unsplash.com/photo-1556742400-b5b7c512de09?w=1200&h=800&fit=crop&auto=format',
      alt: 'Workspace',
    },
    {
      src: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600&h=400&fit=crop&auto=format',
      alt: 'Meeting Room',
    },
    {
      src: 'https://images.unsplash.com/photo-1497366412874-3415097a27e7?w=600&h=400&fit=crop&auto=format',
      alt: 'Office Interior',
    },
  ],
},

'5': {
  title: 'The Joshi Family Home',
  category: 'Residential Interior',
  location: 'Satara, Maharashtra',
  year: '2024',
  size: '2,600 sq ft',
  services: [
    'Interior Design',
    'Design Consultation',
    'Furniture Styling',
    'Material Selection',
  ],
  description: `Designed around the lifestyle of a growing family, the Joshi residence focuses on warmth, flexibility and natural light.

Soft neutral colours, oak textures and custom-built storage create a clutter-free environment while carefully selected furnishings introduce character without overwhelming the space.

The result is a modern family home that feels welcoming throughout every season.`,
  images: [
    {
      src: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&h=800&fit=crop&auto=format',
      alt: 'Living Room',
    },
    {
      src: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=600&h=400&fit=crop&auto=format',
      alt: 'Dining',
    },
    {
      src: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&h=400&fit=crop&auto=format',
      alt: 'Bedroom',
    },
  ],
},

'6': {
  title: 'Verdant Garden — Villa Landscape',
  category: 'Landscape Design',
  location: 'Kolhapur, Maharashtra',
  year: '2024',
  size: '6,500 sq ft',
  services: [
    'Landscape Design',
    'Hardscape Planning',
    'Planting Design',
    'Outdoor Lighting',
  ],
  description: `Verdant Garden transforms a large villa site into a peaceful outdoor retreat inspired by native landscapes.

Curved stone pathways, layered planting beds, water features and ambient lighting create spaces that evolve beautifully throughout the day and across seasons.

Every element was selected to balance aesthetics, biodiversity and long-term maintenance.`,
  images: [
    {
      src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop&auto=format',
      alt: 'Landscape',
    },
    {
      src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&h=400&fit=crop&auto=format',
      alt: 'Garden Path',
    },
    {
      src: 'https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?w=600&h=400&fit=crop&auto=format',
      alt: 'Outdoor Seating',
    },
  ],
},
}

const relatedProjects = [
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=600&h=400&fit=crop&auto=format',
    title: 'Kulkarni Heritage Bungalow',
    category: 'Residential',
    location: 'Kolhapur',
  },
  {
    id: '5',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600&h=400&fit=crop&auto=format',
    title: 'The Joshi Family Home',
    category: 'Residential',
    location: 'Satara',
  },
  {
    id: '6',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop&auto=format',
    title: 'Verdant Garden',
    category: 'Landscape',
    location: 'Kolhapur',
  },
]

export default async function ProjectDetail({ params }: PageProps) {
  const { slug } = await params;
  const project = projectsData[slug];   
  if (!project) {
  notFound();
}

  return (
    <main className="min-h-screen bg-[#FAF8F5]">
      {/* Breadcrumb */}
      <div className="px-6 md:px-12 py-5 border-b border-[#C9C6BE]/30">
        <div className="max-w-[1440px] mx-auto flex items-center gap-2 text-[12px]" style={{ fontFamily: 'Inter, sans-serif' }}>
          <Link href="/" className="text-[#C9C6BE] hover:text-[#C8571E] transition-colors">
            Home
          </Link>
          <span className="text-[#C9C6BE]">/</span>
          <Link href="/projects" className="text-[#C9C6BE] hover:text-[#C8571E] transition-colors">Projects</Link>
          <span className="text-[#C9C6BE]">/</span>
          <span className="text-[#2B2A28]">{project.title}</span>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-12">
        {/* Gallery + Spec */}
        <div className="grid lg:grid-cols-[1fr_320px] gap-10 mb-16">
        <ProjectGallery images={project.images} />

          {/* Spec sidebar */}
          <div className="lg:sticky lg:top-[90px] self-start">
            <div className="bg-white rounded-2xl p-7" style={{ boxShadow: '0 1px 20px rgba(43,42,40,0.07)' }}>
              <p
                className="text-[#C8571E] uppercase tracking-[0.2em] text-[10px] mb-2"
                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600 }}
              >
                Project Brief
              </p>
              <h1
                className="text-[#2B2A28] text-[22px] leading-snug mb-7"
                style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}
              >
                {project.title}
              </h1>
              <dl className="flex flex-col gap-4">
                {[
                  ['Category', project.category],
                  ['Location', project.location],
                  ['Year Completed', project.year],
                  ['Project Size', project.size],
                ].map(([label, value]) => (
                  <div key={label} className="flex flex-col gap-0.5 pb-4 border-b border-[#C9C6BE]/40 last:border-0 last:pb-0">
                    <dt
                      className="text-[#C9C6BE] text-[10px] uppercase tracking-[0.18em]"
                      style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600 }}
                    >
                      {label}
                    </dt>
                    <dd
                      className="text-[#2B2A28] text-[14px]"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {value}
                    </dd>
                  </div>
                ))}
                <div className="flex flex-col gap-2 pb-4 border-b border-[#C9C6BE]/40">
                  <dt
                    className="text-[#C9C6BE] text-[10px] uppercase tracking-[0.18em]"
                    style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600 }}
                  >
                    Services Provided
                  </dt>
                  <dd className="flex flex-col gap-1.5">
                    {project.services.map(s => (
                      <div key={s} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#C8571E] shrink-0" />
                        <span className="text-[#2B2A28] text-[13px]" style={{ fontFamily: 'Inter, sans-serif' }}>
                          {s}
                        </span>
                      </div>
                    ))}
                  </dd>
                </div>
              </dl>
              <Link
                href="/contact"
                className="mt-6 block w-full py-3 bg-[#C8571E] text-white text-[13px] font-medium rounded-full text-center hover:bg-[#b04918] transition-colors"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Start a Similar Project
              </Link>
            </div>
          </div>
        </div>

        {/* Project description */}
        <div className="max-w-[720px] mb-24">
          <p
            className="text-[#C8571E] uppercase tracking-[0.2em] text-[11px] mb-4"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
          >
            Project Story
          </p>
          <h2
            className="text-[#2B2A28] text-2xl md:text-3xl mb-7"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}
          >
            Design &amp; Process
          </h2>
          {project.description.split('\n\n').map((para, i) => (
            <p
              key={i}
              className="text-[#2B2A28]/80 text-[15px] leading-[1.85] mb-5"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {para}
            </p>
          ))}
        </div>

        {/* Related projects */}
        <div>
          <div className="flex items-end justify-between mb-10">
            <h2
              className="text-[#2B2A28] text-2xl md:text-3xl"
              style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}
            >
              Related Projects
            </h2>
            <Link href="/projects" className="text-[#C8571E] text-[13px] font-medium underline underline-offset-4">
              View all →
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {relatedProjects.map(p => (
              <Link
                key={p.id}
                href={`/projects/${p.id}`}
                className="group block rounded-2xl overflow-hidden bg-white hover:shadow-xl transition-all duration-300"
                style={{ boxShadow: '0 1px 12px rgba(43,42,40,0.06)' }}
              >
                <div className="relative overflow-hidden h-[220px] bg-[#C9C6BE]">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 text-[#C8571E] text-[11px] font-medium rounded-full">
                      {p.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3
                    className="text-[#2B2A28] text-[17px] mb-1 group-hover:text-[#C8571E] transition-colors"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}
                  >
                    {p.title}
                  </h3>
                  <p className="text-[#C9C6BE] text-[13px]">{p.location}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

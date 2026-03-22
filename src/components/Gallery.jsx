const photos = [
  {
    src: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=600&q=80&auto=format&fit=crop',
    label: 'Balayage',
    span: 'row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80&auto=format&fit=crop',
    label: 'Novia',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80&auto=format&fit=crop',
    label: 'Color',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1527799820374-87591a16c725?w=600&q=80&auto=format&fit=crop',
    label: 'Corte y Estilo',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=600&q=80&auto=format&fit=crop',
    label: 'Tratamiento',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80&auto=format&fit=crop',
    label: 'Mechas',
    span: '',
  },
]

export default function Gallery() {
  return (
    <section id="gallery" className="bg-charcoal py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div>
            <span className="font-sans text-gold text-xs tracking-[0.3em] uppercase mb-5 block">
              Nuestro Trabajo
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-cream leading-tight">
              El arte de la transformación
            </h2>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline self-start flex items-center gap-3 text-[10px]"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
            </svg>
            Síguenos en Instagram
          </a>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {photos.map((photo, i) => (
            <div
              key={i}
              className={`relative overflow-hidden group cursor-pointer ${photo.span}`}
            >
              <img
                src={photo.src}
                alt={photo.label}
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                  photo.span === 'row-span-2' ? 'h-full min-h-[440px]' : 'h-52 md:h-64'
                }`}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/50 transition-all duration-400 flex items-center justify-center">
                <span className="font-sans text-cream text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-cream/60 px-4 py-2">
                  {photo.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram CTA */}
        <div className="text-center mt-12">
          <p className="font-sans text-cream/40 text-xs tracking-widest uppercase mb-6">
            Ver más de nuestro trabajo
          </p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-gold text-xs tracking-widest uppercase hover:text-gold-light transition-colors duration-300 underline underline-offset-4"
          >
            @AlexandraHairMadrid
          </a>
        </div>
      </div>
    </section>
  )
}

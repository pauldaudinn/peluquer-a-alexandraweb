export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-charcoal">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1800&q=80&auto=format&fit=crop"
          alt="Peluquería de lujo Alexandra"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
      </div>

      {/* Decorative gold line */}
      <div className="absolute top-0 left-0 w-px h-full bg-gradient-to-b from-transparent via-gold/40 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-32 md:py-0 w-full">
        <div className="max-w-2xl">
          {/* Pre-title */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-px bg-gold" />
            <span className="font-sans text-gold text-xs tracking-[0.3em] uppercase">
              Peluquería · Rivas-Vaciamadrid
            </span>
          </div>

          {/* Main title */}
          <h1 className="font-serif text-5xl md:text-7xl font-light text-cream leading-[1.1] mb-6">
            Donde la belleza
            <br />
            <em className="not-italic" style={{
              background: 'linear-gradient(135deg, #C9A96E 0%, #E8D5A3 50%, #C9A96E 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              se convierte en arte.
            </em>
          </h1>

          {/* Subheadline */}
          <p className="font-sans text-cream/60 text-base md:text-lg font-light leading-relaxed mb-10 max-w-lg">
            Un espacio de elegancia en Rivas-Vaciamadrid. Cuidado capilar personalizado
            por expertas que escuchan, asesoran y transforman — para que salgas sintiéndote
            verdaderamente tú misma.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#booking" className="btn-primary text-center">
              Reserva Tu Experiencia
            </a>
            <a href="#services" className="btn-outline text-center">
              Ver Servicios
            </a>
          </div>

          {/* Trust indicators */}
          <div className="flex items-center gap-8 mt-16 pt-8 border-t border-cream/10">
            <div>
              <div className="font-serif text-3xl text-gold font-light">10+</div>
              <div className="font-sans text-cream/50 text-xs tracking-widest uppercase mt-1">Años de Experiencia</div>
            </div>
            <div className="w-px h-10 bg-cream/10" />
            <div>
              <div className="font-serif text-3xl text-gold font-light">500+</div>
              <div className="font-sans text-cream/50 text-xs tracking-widest uppercase mt-1">Clientas Felices</div>
            </div>
            <div className="w-px h-10 bg-cream/10" />
            <div>
              <div className="font-serif text-3xl text-gold font-light">4.9</div>
              <div className="font-sans text-cream/50 text-xs tracking-widest uppercase mt-1">Valoración Google</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="font-sans text-cream/30 text-[10px] tracking-widest uppercase">Desliza</span>
        <div className="w-px h-12 bg-gradient-to-b from-gold/60 to-transparent animate-pulse" />
      </div>
    </section>
  )
}

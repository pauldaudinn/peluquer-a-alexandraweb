import { Instagram, Phone, MapPin } from 'lucide-react'

const links = {
  'Servicios': ['Coloración Capilar', 'Balayage', 'Corte de Precisión', 'Tratamientos', 'Peinado de Novia'],
  'Peluquería': ['Quiénes Somos', 'Nuestro Equipo', 'Galería', 'Opiniones', 'Tarjetas Regalo'],
}

export default function Footer() {
  return (
    <footer className="bg-charcoal border-t border-cream/10">
      {/* Top CTA Banner */}
      <div className="bg-gold/10 border-b border-gold/20 py-10 text-center">
        <p className="font-serif text-2xl md:text-3xl text-cream font-light italic mb-4">
          "¿Lista para sentirte tú misma de nuevo?"
        </p>
        <a href="#booking" className="btn-primary text-[10px]">
          Reservar Mi Cita
        </a>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
        <div className="grid md:grid-cols-4 gap-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-6">
              <div className="font-serif text-2xl font-light text-cream tracking-widest">Alexandra</div>
              <div className="font-sans text-[9px] text-gold tracking-[0.3em] uppercase mt-1">Peluquería · Rivas-Vaciamadrid</div>
            </div>
            <p className="font-sans text-cream/40 text-xs font-light leading-relaxed mb-8 max-w-[180px]">
              Un espacio de elegancia donde la belleza se convierte en arte.
            </p>
            {/* Social */}
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-cream/20 flex items-center justify-center hover:border-gold transition-colors duration-300 group"
                aria-label="Instagram"
              >
                <Instagram size={14} className="text-cream/40 group-hover:text-gold transition-colors" />
              </a>
              <a
                href="tel:+34912345678"
                className="w-9 h-9 border border-cream/20 flex items-center justify-center hover:border-gold transition-colors duration-300 group"
                aria-label="Llamar"
              >
                <Phone size={14} className="text-cream/40 group-hover:text-gold transition-colors" />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="font-sans text-cream/80 text-xs tracking-widest uppercase mb-6 font-medium">
                {category}
              </h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="font-sans text-cream/40 text-xs font-light hover:text-gold transition-colors duration-300"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h4 className="font-sans text-cream/80 text-xs tracking-widest uppercase mb-6 font-medium">
              Encuéntranos
            </h4>
            <div className="space-y-5">
              <div className="flex gap-3">
                <MapPin size={13} className="text-gold flex-shrink-0 mt-0.5" />
                <div className="font-sans text-cream/40 text-xs font-light leading-relaxed">
                  CC Santa Mónica, C. Aloe, 14<br />
                  28522 Rivas-Vaciamadrid<br />
                  Madrid, España
                </div>
              </div>
              <div className="font-sans text-cream/40 text-xs font-light leading-relaxed">
                <div className="text-cream/60 text-[10px] tracking-widest uppercase mb-2">Horario</div>
                Lun–Vie: 9:00–20:00<br />
                Sáb: 9:00–18:00<br />
                Dom: Cerrado
              </div>
              <a
                href="tel:+34912345678"
                className="font-sans text-cream/40 text-xs font-light hover:text-gold transition-colors block"
              >
                +34 912 345 678
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-cream/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-sans text-cream/25 text-[10px] tracking-widest uppercase">
            © {new Date().getFullYear()} Peluquería Alexandra. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            <a href="#" className="font-sans text-cream/25 text-[10px] tracking-widest uppercase hover:text-cream/50 transition-colors">
              Política de Privacidad
            </a>
            <a href="#" className="font-sans text-cream/25 text-[10px] tracking-widest uppercase hover:text-cream/50 transition-colors">
              Política de Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

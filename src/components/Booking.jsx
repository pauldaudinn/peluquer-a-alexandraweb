import { useState } from 'react'
import { Phone, MapPin, Clock, Instagram, CheckCircle } from 'lucide-react'

const services = [
  'Coloración Capilar',
  'Balayage y Mechas',
  'Corte de Precisión',
  'Brushing y Peinado',
  'Tratamiento de Keratina',
  'Peinado de Novia',
  'Corrección de Color',
  'Otro / Consulta',
]

export default function Booking() {
  const [form, setForm] = useState({ name: '', phone: '', service: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="booking" className="bg-charcoal-light py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="font-sans text-gold text-xs tracking-[0.3em] uppercase mb-5 block">
            Reserva Tu Visita
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-cream leading-tight">
            Empieza tu transformación
          </h2>
          <div className="w-16 h-px bg-gold mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          {/* Left: Info */}
          <div className="flex flex-col justify-between">
            <div>
              <p className="font-sans text-cream/60 font-light leading-relaxed mb-12 max-w-md">
                ¿Lista para vivir la experiencia Alexandra? Rellena el formulario y nuestro
                equipo se pondrá en contacto contigo en menos de 24 horas para confirmar
                tu cita y resolver cualquier duda.
              </p>

              <div className="space-y-8">
                <div className="flex gap-5">
                  <div className="flex-shrink-0 w-10 h-10 border border-gold/40 flex items-center justify-center">
                    <MapPin size={15} className="text-gold" />
                  </div>
                  <div>
                    <div className="font-sans text-cream text-sm font-medium tracking-wide mb-1">Ubicación</div>
                    <div className="font-sans text-cream/50 text-sm font-light leading-relaxed">
                      Centro Comercial Santa Mónica<br />
                      C. Aloe, 14, 28522<br />
                      Rivas-Vaciamadrid, Madrid
                      <br />
                      <a
                        href="https://maps.google.com/?q=C.+Aloe+14+Rivas-Vaciamadrid+Madrid"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gold hover:text-gold-light transition-colors text-xs tracking-widest uppercase mt-2 inline-block"
                      >
                        Cómo Llegar →
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="flex-shrink-0 w-10 h-10 border border-gold/40 flex items-center justify-center">
                    <Clock size={15} className="text-gold" />
                  </div>
                  <div>
                    <div className="font-sans text-cream text-sm font-medium tracking-wide mb-1">Horario</div>
                    <div className="font-sans text-cream/50 text-sm font-light leading-relaxed">
                      Lunes – Viernes: 9:00 – 20:00<br />
                      Sábado: 9:00 – 18:00<br />
                      Domingo: Cerrado
                    </div>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="flex-shrink-0 w-10 h-10 border border-gold/40 flex items-center justify-center">
                    <Phone size={15} className="text-gold" />
                  </div>
                  <div>
                    <div className="font-sans text-cream text-sm font-medium tracking-wide mb-1">Teléfono</div>
                    <a href="tel:+34912345678" className="font-sans text-cream/50 text-sm font-light hover:text-gold transition-colors">
                      +34 912 345 678
                    </a>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="flex-shrink-0 w-10 h-10 border border-gold/40 flex items-center justify-center">
                    <Instagram size={15} className="text-gold" />
                  </div>
                  <div>
                    <div className="font-sans text-cream text-sm font-medium tracking-wide mb-1">Instagram</div>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-sans text-cream/50 text-sm font-light hover:text-gold transition-colors"
                    >
                      @AlexandraHairMadrid
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="mt-12 relative overflow-hidden h-44 border border-gold/20">
              <iframe
                title="Ubicación Peluquería Alexandra"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3039.56!2d-3.5166!3d40.3577!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd41879b0e4b5b4b%3A0x1!2sCentro+Comercial+Santa+M%C3%B3nica%2C+C.+Aloe%2C+14%2C+28522+Rivas-Vaciamadrid!5e0!3m2!1ses!2ses!4v1706000000000!5m2!1ses!2ses"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(100%) invert(90%) contrast(80%)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Form */}
          <div>
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-20">
                <CheckCircle size={48} className="text-gold mb-6" />
                <h3 className="font-serif text-3xl text-cream font-light mb-4">Gracias, {form.name}.</h3>
                <p className="font-sans text-cream/60 font-light max-w-sm leading-relaxed">
                  Hemos recibido tu solicitud y nos pondremos en contacto contigo
                  en menos de 24 horas para confirmar tu cita.
                </p>
                <div className="w-16 h-px bg-gold mt-8" />
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="font-sans text-cream/50 text-[10px] tracking-widest uppercase block mb-2">
                    Tu Nombre *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Nombre completo"
                    className="w-full bg-charcoal border border-cream/10 focus:border-gold/60 outline-none text-cream font-sans text-sm font-light px-5 py-4 transition-colors duration-300 placeholder:text-cream/25"
                  />
                </div>

                <div>
                  <label className="font-sans text-cream/50 text-[10px] tracking-widest uppercase block mb-2">
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+34 000 000 000"
                    className="w-full bg-charcoal border border-cream/10 focus:border-gold/60 outline-none text-cream font-sans text-sm font-light px-5 py-4 transition-colors duration-300 placeholder:text-cream/25"
                  />
                </div>

                <div>
                  <label className="font-sans text-cream/50 text-[10px] tracking-widest uppercase block mb-2">
                    Servicio
                  </label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full bg-charcoal border border-cream/10 focus:border-gold/60 outline-none text-cream font-sans text-sm font-light px-5 py-4 transition-colors duration-300 appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-charcoal">Selecciona un servicio</option>
                    {services.map((s) => (
                      <option key={s} value={s} className="bg-charcoal">{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-sans text-cream/50 text-[10px] tracking-widest uppercase block mb-2">
                    Mensaje / Fecha Preferida
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Cuéntanos tus objetivos capilares, fecha u hora preferida, o cualquier pregunta..."
                    className="w-full bg-charcoal border border-cream/10 focus:border-gold/60 outline-none text-cream font-sans text-sm font-light px-5 py-4 transition-colors duration-300 placeholder:text-cream/25 resize-none"
                  />
                </div>

                <button type="submit" className="btn-primary w-full text-center">
                  Solicitar Cita
                </button>

                <p className="font-sans text-cream/30 text-[10px] tracking-wide text-center">
                  Nos pondremos en contacto en menos de 24 horas para confirmar tu reserva.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

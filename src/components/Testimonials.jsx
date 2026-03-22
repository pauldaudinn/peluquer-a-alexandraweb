import { Star, Quote } from 'lucide-react'
import { useState } from 'react'

const testimonials = [
  {
    name: 'Sofía M.',
    since: 'Clienta desde 2019',
    rating: 5,
    text: 'Alexandra es más que una peluquería — es un ritual. Desde que entras, te sientes cuidada. No solo te cortan o tiñen el pelo; te asesoran de verdad sobre lo que mejor te va. Siempre salgo sintiéndome la mejor versión de mí misma.',
    service: 'Color y Corte',
  },
  {
    name: 'Lucía R.',
    since: 'Clienta desde 2021',
    rating: 5,
    text: 'Tenía miedo de hacer un cambio grande, pero el equipo me hizo sentir completamente tranquila. Me escucharon, me mostraron referencias y me explicaron cada paso. El resultado superó todo lo que imaginaba. Mi confianza se transformó por completo.',
    service: 'Balayage',
  },
  {
    name: 'Carmen V.',
    since: 'Clienta desde 2020',
    rating: 5,
    text: 'He probado muchas peluquerías en la zona y nada se compara. La atención al detalle es excepcional — recuerdan tus preferencias, tu estilo de vida, incluso tu última cita. Se siente personal cada vez. Una experiencia de lujo de verdad.',
    service: 'Tratamiento de Keratina',
  },
  {
    name: 'Isabel G.',
    since: 'Clienta desde 2022',
    rating: 5,
    text: 'Vine para la prueba de novia y me fui completamente enamorada de mi look. El equipo entendió exactamente el estilo que quería — elegante pero natural. El día de mi boda me sentí guapísima y yo misma. No puedo agradecerles lo suficiente.',
    service: 'Peinado de Novia',
  },
  {
    name: 'Ana P.',
    since: 'Clienta desde 2018',
    rating: 5,
    text: 'Seis años y nunca he pensado en ir a otra parte. La consistencia, la calidez, la profesionalidad — Alexandra se ha convertido en parte de mi vida. Mis amigas siempre me preguntan quién me hace el pelo. A todas las mando aquí.',
    service: 'Clienta Habitual',
  },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)

  return (
    <section id="testimonials" className="bg-charcoal-light py-28 md:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="font-sans text-gold text-xs tracking-[0.3em] uppercase mb-5 block">
            Lo Que Dicen Nuestras Clientas
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-cream leading-tight">
            Palabras que nos llenan
          </h2>
          <div className="w-16 h-px bg-gold mx-auto mt-6" />
        </div>

        {/* Main testimonial */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <Quote size={32} className="text-gold/30 mx-auto mb-8" />
          <p className="font-serif text-xl md:text-2xl font-light text-cream/85 leading-relaxed italic mb-10 min-h-[120px] transition-all duration-500">
            "{testimonials[active].text}"
          </p>
          <div className="flex justify-center gap-1 mb-4">
            {Array.from({ length: testimonials[active].rating }).map((_, i) => (
              <Star key={i} size={14} className="text-gold fill-gold" />
            ))}
          </div>
          <div className="font-sans text-cream text-sm tracking-wide font-medium">
            {testimonials[active].name}
          </div>
          <div className="font-sans text-cream/40 text-xs tracking-widest uppercase mt-1">
            {testimonials[active].since} · {testimonials[active].service}
          </div>
        </div>

        {/* Selector dots */}
        <div className="flex justify-center gap-3 mb-16">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`transition-all duration-300 ${
                i === active
                  ? 'w-8 h-px bg-gold'
                  : 'w-4 h-px bg-cream/20 hover:bg-cream/40'
              }`}
              aria-label={`Ver testimonio ${i + 1}`}
            />
          ))}
        </div>

        {/* All testimonials grid */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {testimonials.slice(0, 3).map((t, i) => (
            <button
              key={t.name}
              onClick={() => setActive(i)}
              className={`text-left p-8 border transition-all duration-300 group ${
                active === i
                  ? 'border-gold/60 bg-charcoal'
                  : 'border-cream/10 bg-charcoal hover:border-gold/30'
              }`}
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={11} className="text-gold fill-gold" />
                ))}
              </div>
              <p className="font-sans text-cream/60 text-sm font-light leading-relaxed mb-5 line-clamp-3">
                "{t.text}"
              </p>
              <div className="font-sans text-cream/80 text-xs font-medium tracking-wide">{t.name}</div>
              <div className="font-sans text-cream/35 text-[10px] tracking-widest uppercase mt-1">{t.service}</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

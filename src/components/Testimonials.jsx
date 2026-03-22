import { Star, Quote } from 'lucide-react'
import { useState } from 'react'

const testimonials = [
  {
    name: 'Sofia M.',
    since: 'Client since 2019',
    rating: 5,
    text: 'Alexandra is more than a salon — it\'s a ritual. From the moment you walk in, you feel taken care of. They don\'t just cut or colour your hair; they genuinely advise you on what will work best for you. I always leave feeling like the best version of myself.',
    service: 'Colour & Cut',
  },
  {
    name: 'Lucía R.',
    since: 'Client since 2021',
    rating: 5,
    text: 'I was nervous about a big change, but the team made me feel completely safe. They listened to every concern, showed me references, and walked me through each step. The result was beyond what I had imagined. My confidence completely transformed.',
    service: 'Balayage',
  },
  {
    name: 'Carmen V.',
    since: 'Client since 2020',
    rating: 5,
    text: 'I\'ve tried many salons in Madrid and nothing compares. The attention to detail is exceptional — they remember your preferences, your lifestyle, even your last appointment. It feels personal every single time. Truly a luxury experience.',
    service: 'Keratin Treatment',
  },
  {
    name: 'Isabel G.',
    since: 'Client since 2022',
    rating: 5,
    text: 'I came in for my wedding trial and left completely in love with my look. The team understood exactly the vibe I wanted — elegant but natural. On my wedding day, I felt beautiful and myself. I cannot thank them enough.',
    service: 'Bridal Styling',
  },
  {
    name: 'Ana P.',
    since: 'Client since 2018',
    rating: 5,
    text: 'Six years and I have never once considered going elsewhere. The consistency, the warmth, the expertise — Alexandra has become part of my life. My friends always ask who does my hair. I send them all here.',
    service: 'Regular Client',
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
            Client Stories
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-cream leading-tight">
            Words from our clients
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
              aria-label={`View testimonial ${i + 1}`}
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

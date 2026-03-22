import { Sparkles, Heart, Award } from 'lucide-react'

const values = [
  {
    icon: Sparkles,
    title: 'Expert Consultation',
    desc: 'Every visit begins with a personalised consultation. We listen to understand your lifestyle, your goals, and what truly makes you feel beautiful.',
  },
  {
    icon: Heart,
    title: 'Warmth & Trust',
    desc: 'Our clients return not just for the results — but for how we make them feel. A space where you are seen, valued, and cared for.',
  },
  {
    icon: Award,
    title: 'Premium Craftsmanship',
    desc: 'We use only the finest professional products and continuously train in the latest techniques to deliver excellence with every visit.',
  },
]

export default function About() {
  return (
    <section id="about" className="bg-charcoal-light py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          {/* Image side */}
          <div className="relative">
            <div className="relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=80&auto=format&fit=crop"
                alt="Alexandra salon interior"
                className="w-full h-[520px] object-cover"
              />
              {/* Gold frame accent */}
              <div className="absolute top-6 left-6 right-6 bottom-6 border border-gold/30 pointer-events-none" />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-8 -right-4 md:-right-8 bg-charcoal border border-gold/30 p-6 shadow-2xl max-w-[200px]">
              <div className="font-serif text-4xl text-gold font-light mb-1">15</div>
              <div className="font-sans text-cream/60 text-xs tracking-widest uppercase leading-relaxed">
                Years of artistry in Madrid
              </div>
            </div>
          </div>

          {/* Text side */}
          <div>
            <span className="font-sans text-gold text-xs tracking-[0.3em] uppercase mb-5 block">
              Our Philosophy
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-cream leading-tight mb-6">
              More than a salon —<br />
              <em className="not-italic text-gold/80">a transformation.</em>
            </h2>
            <p className="font-sans text-cream/60 font-light leading-relaxed mb-4">
              At Alexandra, we believe that a great hairstyle is a form of self-expression.
              Since opening our doors in Madrid, we have built a reputation on trust,
              artistry, and genuine human connection.
            </p>
            <p className="font-sans text-cream/60 font-light leading-relaxed mb-10">
              Our team of passionate stylists are not just technicians — they are confidants.
              People who take time to truly understand you, advise honestly, and create
              results that feel authentically yours.
            </p>

            {/* Values */}
            <div className="space-y-6">
              {values.map((v) => (
                <div key={v.title} className="flex gap-5">
                  <div className="flex-shrink-0 w-10 h-10 border border-gold/40 flex items-center justify-center">
                    <v.icon size={16} className="text-gold" />
                  </div>
                  <div>
                    <h3 className="font-sans text-cream text-sm font-medium tracking-wide mb-1">{v.title}</h3>
                    <p className="font-sans text-cream/50 text-sm font-light leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

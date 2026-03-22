import { Sparkles, Heart, Award } from 'lucide-react'

const values = [
  {
    icon: Sparkles,
    title: 'Asesoramiento Personalizado',
    desc: 'Cada visita comienza con una consulta personalizada. Escuchamos para entender tu estilo de vida, tus objetivos y lo que realmente te hace sentir guapa.',
  },
  {
    icon: Heart,
    title: 'Calidez y Confianza',
    desc: 'Nuestras clientas vuelven no solo por los resultados — sino por cómo las hacemos sentir. Un espacio donde eres vista, valorada y cuidada con mimo.',
  },
  {
    icon: Award,
    title: 'Excelencia Profesional',
    desc: 'Utilizamos únicamente los mejores productos profesionales y nos formamos continuamente en las últimas técnicas para ofrecer resultados excepcionales en cada visita.',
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
                alt="Interior de la peluquería Alexandra"
                className="w-full h-[520px] object-cover"
              />
              {/* Gold frame accent */}
              <div className="absolute top-6 left-6 right-6 bottom-6 border border-gold/30 pointer-events-none" />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-8 -right-4 md:-right-8 bg-charcoal border border-gold/30 p-6 shadow-2xl max-w-[200px]">
              <div className="font-serif text-4xl text-gold font-light mb-1">15</div>
              <div className="font-sans text-cream/60 text-xs tracking-widest uppercase leading-relaxed">
                Años de arte capilar en Madrid
              </div>
            </div>
          </div>

          {/* Text side */}
          <div>
            <span className="font-sans text-gold text-xs tracking-[0.3em] uppercase mb-5 block">
              Nuestra Filosofía
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-cream leading-tight mb-6">
              Más que una peluquería —<br />
              <em className="not-italic text-gold/80">una transformación.</em>
            </h2>
            <p className="font-sans text-cream/60 font-light leading-relaxed mb-4">
              En Alexandra creemos que un buen peinado es una forma de expresión personal.
              Desde que abrimos nuestras puertas en Rivas-Vaciamadrid, hemos construido
              nuestra reputación sobre la confianza, la artesanía y la conexión humana genuina.
            </p>
            <p className="font-sans text-cream/60 font-light leading-relaxed mb-10">
              Nuestro equipo de estilistas apasionadas no son solo técnicas — son consejeras.
              Personas que se toman el tiempo de entenderte de verdad, te asesoran con honestidad
              y crean resultados que se sienten auténticamente tuyos.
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

const services = [
  {
    number: '01',
    category: 'Colour',
    title: 'Hair Colouring & Highlights',
    desc: 'From sun-kissed balayage to rich, dimensional colour — precision work that enhances your natural beauty and suits your lifestyle.',
    items: ['Balayage & Ombre', 'Full Colour', 'Highlights & Lowlights', 'Colour Correction'],
    img: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80&auto=format&fit=crop',
  },
  {
    number: '02',
    category: 'Cut & Style',
    title: 'Precision Cuts & Styling',
    desc: 'Every cut begins with listening. We tailor each style to your face shape, hair texture, and daily routine — beautifully effortless.',
    items: ['Women\'s Cut', 'Men\'s Cut', 'Blowout & Finish', 'Special Occasion Styling'],
    img: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&q=80&auto=format&fit=crop',
  },
  {
    number: '03',
    category: 'Treatments',
    title: 'Nourishing Hair Treatments',
    desc: 'Restore brilliance, strength, and softness with our professional treatment menu — personalised to your hair\'s unique needs.',
    items: ['Keratin Treatment', 'Deep Conditioning', 'Scalp Treatment', 'Olaplex Repair'],
    img: 'https://images.unsplash.com/photo-1522337913048-37b44c41cf06?w=600&q=80&auto=format&fit=crop',
  },
  {
    number: '04',
    category: 'Bridal',
    title: 'Bridal & Special Events',
    desc: 'Your most important moments deserve perfection. We create timeless looks that photograph beautifully and last all day.',
    items: ['Bridal Trial', 'Wedding Day Styling', 'Bridesmaid Packages', 'Event Up-dos'],
    img: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80&auto=format&fit=crop',
  },
]

export default function Services() {
  return (
    <section id="services" className="bg-charcoal py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="font-sans text-gold text-xs tracking-[0.3em] uppercase mb-5 block">
            What We Offer
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-cream leading-tight">
            Services crafted for you
          </h2>
          <div className="w-16 h-px bg-gold mx-auto mt-6" />
        </div>

        {/* Service grid */}
        <div className="space-y-0">
          {services.map((service, i) => (
            <div
              key={service.number}
              className={`grid md:grid-cols-2 gap-0 border-t border-cream/10 group ${
                i === services.length - 1 ? 'border-b' : ''
              }`}
            >
              {/* Image */}
              <div className={`relative overflow-hidden h-72 md:h-80 ${i % 2 === 1 ? 'md:order-2' : ''}`}>
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-70 group-hover:opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
                <span className="absolute bottom-6 left-6 font-serif text-6xl text-gold/20 font-light leading-none">
                  {service.number}
                </span>
              </div>

              {/* Content */}
              <div className={`flex flex-col justify-center p-10 md:p-14 bg-charcoal-light ${i % 2 === 1 ? 'md:order-1' : ''}`}>
                <span className="font-sans text-gold text-xs tracking-[0.3em] uppercase mb-4">
                  {service.category}
                </span>
                <h3 className="font-serif text-2xl md:text-3xl font-light text-cream mb-4">
                  {service.title}
                </h3>
                <p className="font-sans text-cream/55 font-light text-sm leading-relaxed mb-6">
                  {service.desc}
                </p>
                <ul className="space-y-2 mb-8">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <div className="w-4 h-px bg-gold flex-shrink-0" />
                      <span className="font-sans text-cream/60 text-xs tracking-wide">{item}</span>
                    </li>
                  ))}
                </ul>
                <a href="#booking" className="btn-outline self-start text-[10px]">
                  Book This Service
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

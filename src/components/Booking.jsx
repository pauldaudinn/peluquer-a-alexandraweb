import { useState } from 'react'
import { Phone, MapPin, Clock, Instagram, CheckCircle } from 'lucide-react'

const services = [
  'Hair Colouring',
  'Balayage & Highlights',
  'Precision Cut',
  'Blow-out & Styling',
  'Keratin Treatment',
  'Bridal Styling',
  'Colour Correction',
  'Other / Consultation',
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
            Reserve Your Visit
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-cream leading-tight">
            Begin your transformation
          </h2>
          <div className="w-16 h-px bg-gold mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          {/* Left: Info */}
          <div className="flex flex-col justify-between">
            <div>
              <p className="font-sans text-cream/60 font-light leading-relaxed mb-12 max-w-md">
                Ready to experience Alexandra? Fill in the form and our team will contact
                you within 24 hours to confirm your appointment and answer any questions.
              </p>

              <div className="space-y-8">
                <div className="flex gap-5">
                  <div className="flex-shrink-0 w-10 h-10 border border-gold/40 flex items-center justify-center">
                    <MapPin size={15} className="text-gold" />
                  </div>
                  <div>
                    <div className="font-sans text-cream text-sm font-medium tracking-wide mb-1">Location</div>
                    <div className="font-sans text-cream/50 text-sm font-light">
                      Calle Serrano 45, Madrid 28001<br />
                      <a
                        href="https://maps.google.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gold hover:text-gold-light transition-colors text-xs tracking-widest uppercase mt-1 inline-block"
                      >
                        Get Directions →
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="flex-shrink-0 w-10 h-10 border border-gold/40 flex items-center justify-center">
                    <Clock size={15} className="text-gold" />
                  </div>
                  <div>
                    <div className="font-sans text-cream text-sm font-medium tracking-wide mb-1">Opening Hours</div>
                    <div className="font-sans text-cream/50 text-sm font-light leading-relaxed">
                      Monday – Friday: 9:00 – 20:00<br />
                      Saturday: 9:00 – 18:00<br />
                      Sunday: Closed
                    </div>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="flex-shrink-0 w-10 h-10 border border-gold/40 flex items-center justify-center">
                    <Phone size={15} className="text-gold" />
                  </div>
                  <div>
                    <div className="font-sans text-cream text-sm font-medium tracking-wide mb-1">Phone</div>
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

            {/* Map placeholder */}
            <div className="mt-12 relative overflow-hidden h-40 border border-gold/20">
              <iframe
                title="Salon location map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12140.486882048!2d-3.6890459!3d40.4167754!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd42287d1e4e9f53%3A0x7882c5e93c748b84!2sCalle%20de%20Serrano%2C%20Madrid!5e0!3m2!1sen!2ses!4v1706000000000!5m2!1sen!2ses"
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
                <h3 className="font-serif text-3xl text-cream font-light mb-4">Thank you, {form.name}.</h3>
                <p className="font-sans text-cream/60 font-light max-w-sm leading-relaxed">
                  We have received your request and will be in touch within 24 hours
                  to confirm your appointment.
                </p>
                <div className="w-16 h-px bg-gold mt-8" />
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="font-sans text-cream/50 text-[10px] tracking-widest uppercase block mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Full name"
                    className="w-full bg-charcoal border border-cream/10 focus:border-gold/60 outline-none text-cream font-sans text-sm font-light px-5 py-4 transition-colors duration-300 placeholder:text-cream/25"
                  />
                </div>

                <div>
                  <label className="font-sans text-cream/50 text-[10px] tracking-widest uppercase block mb-2">
                    Phone Number *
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
                    Service
                  </label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full bg-charcoal border border-cream/10 focus:border-gold/60 outline-none text-cream font-sans text-sm font-light px-5 py-4 transition-colors duration-300 appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-charcoal">Select a service</option>
                    {services.map((s) => (
                      <option key={s} value={s} className="bg-charcoal">{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-sans text-cream/50 text-[10px] tracking-widest uppercase block mb-2">
                    Message / Preferred Date
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tell us about your hair goals, preferred date/time, or any questions..."
                    className="w-full bg-charcoal border border-cream/10 focus:border-gold/60 outline-none text-cream font-sans text-sm font-light px-5 py-4 transition-colors duration-300 placeholder:text-cream/25 resize-none"
                  />
                </div>

                <button type="submit" className="btn-primary w-full text-center">
                  Request Appointment
                </button>

                <p className="font-sans text-cream/30 text-[10px] tracking-wide text-center">
                  We will contact you within 24 hours to confirm your booking.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

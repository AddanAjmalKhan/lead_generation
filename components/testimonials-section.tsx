'use client'

import { useScrollAnimation } from '@/hooks/use-scroll-animation'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Miller',
    role: 'Owner, Pristine Clean Co',
    content: 'GrowizPro increased our appointment bookings by 250% in the first month. We finally stopped worrying about where the next client is coming from.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=sarah',
    stat: '+250%',
    statLabel: 'Bookings'
  },
  {
    name: 'Robert Garcia',
    role: 'Founder, Garcia Commercial Cleaning',
    content: 'The appointment quality is incredible. They handle the outreach, and I just show up and close the deals. Highly recommend to any cleaning business owner.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=robert',
    stat: '3x',
    statLabel: 'Revenue growth'
  },
  {
    name: 'Emily Chen',
    role: 'Director, Sparkle & Shine Services',
    content: 'Finally, a platform that understands the cleaning industry. From lead capture to booking — it is seamless and has scaled our business faster than we imagined.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=emily',
    stat: '18 days',
    statLabel: 'To first walkthrough'
  }
]

export function TestimonialsSection() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="py-32 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute bottom-0 right-0 w-[700px] h-[600px] bg-primary/5 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className={`text-center mb-24 ${isVisible ? 'animate-slideDown' : 'opacity-0'}`} ref={ref}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
            Success Stories
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
            Trusted by the{' '}
            <span className="text-primary">world&apos;s best teams</span>
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Don&apos;t just take our word for it. Here is how cleaning businesses are using GrowizPro to redefine their growth.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`relative p-10 rounded-[2.5rem] border border-white/10 bg-[#0F172A] group hover:shadow-[0_20px_60px_rgba(14,165,233,0.15)] transition-all duration-500 hover:-translate-y-3 flex flex-col ${isVisible ? 'animate-slideUp' : 'opacity-0'}`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />

              {/* Top: Quote icon + stat */}
              <div className="flex items-start justify-between mb-8">
                <div className="text-white/5 group-hover:text-primary/15 transition-colors duration-500">
                  <Quote className="w-10 h-10 fill-current" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black text-primary group-hover:scale-110 transition-transform duration-300 inline-block">
                    {testimonial.stat}
                  </div>
                  <p className="text-[10px] text-white/40 uppercase tracking-wider">{testimonial.statLabel}</p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-lg text-white/75 mb-8 leading-relaxed italic flex-grow group-hover:text-white/90 transition-colors">
                &quot;{testimonial.content}&quot;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                <div className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-primary/20 shadow-xl group-hover:border-primary transition-all duration-500 flex-shrink-0">
                  <img src={testimonial.avatar} alt={testimonial.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-bold text-white group-hover:text-primary transition-colors">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-white/40 uppercase tracking-widest font-semibold">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Social proof bar */}
        <div className={`mt-16 flex flex-wrap items-center justify-center gap-8 ${isVisible ? 'animate-fadeIn' : 'opacity-0'}`} style={{ animationDelay: '0.5s' }}>
          <div className="flex -space-x-3">
            {[1,2,3,4,5].map(i => (
              <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden shadow-md">
                <img src={`https://i.pravatar.cc/80?u=${i+20}`} alt="Client" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          <p className="text-slate-500 text-sm">
            <span className="text-slate-900 font-bold">50+ cleaning businesses</span> trust GrowizPro to fill their calendars
          </p>
        </div>
      </div>
    </section>
  )
}

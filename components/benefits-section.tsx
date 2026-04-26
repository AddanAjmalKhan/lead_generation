'use client'

import { useScrollAnimation } from '@/hooks/use-scroll-animation'
import { CheckCircle2, Zap, Shield, BarChart3, Target, Rocket } from 'lucide-react'

const benefits = [
  {
    icon: Target,
    title: 'Qualified Leads Only',
    description: 'We pre-qualify every lead to ensure they are high-intent and ready to book a cleaning service immediately.'
  },
  {
    icon: Zap,
    title: 'Done-For-You Outreach',
    description: 'Our team handles all the cold calling and email outreach so you can focus on running your cleaning operations.'
  },
  {
    icon: Shield,
    title: 'No Long Contracts',
    description: 'We believe in our results. That is why we offer flexible, month-to-month agreements that keep us performing.'
  },
  {
    icon: Rocket,
    title: 'Results in 30 Days',
    description: 'Our systems are primed for speed. Expect a steady stream of qualified appointments within your first month.'
  }
]

export function BenefitsSection() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="py-32 px-4 sm:px-6 lg:px-8 bg-[#0F172A] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -z-10"></div>

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-6">
              Key Benefits
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              built for your <br />
              <span className="text-primary">predictable growth</span>
            </h2>
          </div>
          <p className="text-lg text-foreground/50 max-w-sm mb-2">
            Our proven systems help cleaning businesses scale quickly by automating the hardest part: booking new clients.
          </p>
        </div>

        {/* Benefits Grid */}
        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <div
                key={index}
                className={`group relative p-8 rounded-3xl border border-white/5 bg-white/5 backdrop-blur-xl hover:bg-white/10 transition-all duration-500 hover:-translate-y-2 ${isVisible ? 'animate-slideUp' : 'opacity-0'
                  }`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Hover gradient glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl -z-10"></div>

                <div className="mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary transition-all duration-500">
                    <Icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-500" />
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-foreground/50 leading-relaxed group-hover:text-foreground/80 transition-colors">
                  {benefit.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

'use client'

import { ShieldCheck, Target, Zap, Clock } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'

const reasons = [
  {
    icon: Target,
    title: 'Industry Exclusive',
    description: "We don't work with your competitors. Once we partner with you, we own your territory exclusively.",
    gradient: 'from-blue-500/20 to-primary/5'
  },
  {
    icon: ShieldCheck,
    title: 'Guaranteed Walkthroughs',
    description: "Performance-based model — you only pay for walkthroughs and appointments that actually happen.",
    gradient: 'from-green-500/20 to-emerald-500/5'
  },
  {
    icon: Zap,
    title: 'Real-time Deployment',
    description: "First campaigns live and booking appointments in as little as 72 hours after onboarding.",
    gradient: 'from-yellow-500/20 to-orange-500/5'
  },
  {
    icon: Clock,
    title: 'Done-For-You Outreach',
    description: "Our professional callers handle the entire outreach process so you can focus on your business.",
    gradient: 'from-purple-500/20 to-pink-500/5'
  }
]

export function WhyChooseUs() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#1E293B] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      {/* bg orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none animate-orb-pulse" />

      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className={`text-center mb-16 ${isVisible ? 'animate-slideDown' : 'opacity-0'}`}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
            Our Edge
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Why cleaning companies <br />
            <span className="text-primary">choose GrowizPro</span>
          </h2>
          <p className="text-lg text-foreground/40 max-w-2xl mx-auto">
            We aren&apos;t just another lead gen agency. We are a growth partner dedicated to filling your calendar with high-value contracts.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, i) => {
            const Icon = reason.icon
            return (
              <div
                key={i}
                className={`relative p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-primary/30 transition-all duration-500 group overflow-hidden hover:-translate-y-2 cursor-default ${isVisible ? 'animate-slideUp' : 'opacity-0'}`}
                style={{ animationDelay: `${i * 120}ms` }}
              >
                {/* Gradient fill on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${reason.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl`} />

                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-400 shadow-lg group-hover:shadow-[0_0_20px_rgba(14,165,233,0.5)]">
                    <Icon className="w-6 h-6 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-primary transition-colors duration-300">
                    {reason.title}
                  </h3>
                  <p className="text-foreground/40 leading-relaxed text-sm group-hover:text-foreground/70 transition-colors duration-300">
                    {reason.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

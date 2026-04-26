'use client'

import Image from 'next/image'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'
import { Search, Zap, TrendingUp } from 'lucide-react'

const steps = [
  {
    icon: Search,
    number: '01',
    title: 'Audit & Analysis',
    description: 'We analyze your current funnel and identify the highest-leverage growth opportunities for your specific local market.',
    detail: 'Market research · ICP profiling · Competitor analysis'
  },
  {
    icon: Zap,
    number: '02',
    title: 'Engineered Deployment',
    description: 'Our team deploys your automated outreach campaigns, fully integrated with your CRM and calendar systems.',
    detail: 'Cold calling · Email sequences · Multi-channel outreach'
  },
  {
    icon: TrendingUp,
    number: '03',
    title: 'Predictable Revenue',
    description: 'Watch as qualified leads become booked appointments, delivering a consistent and scalable ROI every month.',
    detail: 'Lead qualification · Appointment booking · Follow-ups'
  }
]

export function HowItWorks() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="py-32 px-4 sm:px-6 lg:px-8 bg-[#0F172A] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-10 w-2 h-2 bg-primary/50 rounded-full animate-float" />
        <div className="absolute bottom-20 left-10 w-3 h-3 bg-primary/30 rounded-full animate-float-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-5 w-1.5 h-1.5 bg-white/20 rounded-full animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Section Header (Centered above grid) */}
        <div className={`text-center max-w-3xl mx-auto mb-20 ${isVisible ? 'animate-slideDown' : 'opacity-0'}`} ref={ref}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/50 text-xs font-bold uppercase tracking-widest mb-6">
            The Methodology
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Your path to{' '}
            <span className="text-primary">automated scale</span>
          </h2>
          <p className="text-lg text-foreground/50">
            A three-step process designed to remove the friction from your sales cycle and replace it with predictable growth.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* Left Column: Image */}
        <div className={`relative w-full h-[400px] lg:h-[600px] rounded-[2rem] lg:rounded-[2.5rem] overflow-hidden shadow-2xl ${isVisible ? 'animate-slideRight' : 'opacity-0'}`}>
          <Image
            src="/lead.jpg"
            alt="The Methodology"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent opacity-80" />
          <div className="absolute -inset-4 bg-primary/20 blur-3xl -z-10 rounded-full" />
        </div>

        {/* Right Column: Content */}
        <div>
          {/* Steps */}
          <div className="space-y-8 relative">
            {/* Vertical Connecting dashed line */}
            <div className="hidden md:block absolute left-10 top-10 bottom-10 w-px border-l border-dashed border-white/10" />

            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <div
                  key={index}
                  className={`relative group flex flex-col sm:flex-row gap-6 sm:gap-8 ${isVisible ? 'animate-slideUp' : 'opacity-0'}`}
                  style={{ animationDelay: `${index * 180}ms` }}
                >
                  {/* Step Number */}
                  <div className="flex-shrink-0 relative z-10 hidden sm:block">
                    {/* Glow ring on hover */}
                    <div className="absolute inset-0 rounded-2xl bg-primary/20 blur-xl scale-150 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                    <div className="relative w-20 h-20 rounded-2xl bg-[#1E293B] border border-white/10 flex items-center justify-center text-primary font-black text-3xl shadow-2xl group-hover:border-primary/60 group-hover:bg-primary/10 transition-all duration-500 group-hover:-translate-y-2">
                      {step.number}
                    </div>
                  </div>

                  {/* Content card */}
                  <div className="flex-1 p-6 sm:p-8 rounded-3xl bg-white/5 border border-white/5 group-hover:bg-white/8 group-hover:border-white/15 transition-all duration-500 sm:group-hover:-translate-x-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="inline-flex p-2 rounded-lg bg-primary/8 group-hover:bg-primary/20 transition-colors duration-500">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors duration-300">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-foreground/50 leading-relaxed text-sm mb-6 group-hover:text-foreground/75 transition-colors">
                      {step.description}
                    </p>
                    {/* Detail chips */}
                    <div className="flex flex-wrap gap-2">
                      {step.detail.split(' · ').map((d, j) => (
                        <span key={j} className="text-[10px] text-primary/60 bg-primary/5 border border-primary/10 rounded-full px-3 py-1 font-semibold uppercase tracking-wide group-hover:border-primary/30 group-hover:text-primary/90 transition-all duration-300">
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
        </div>
      </div>
    </section>
  )
}

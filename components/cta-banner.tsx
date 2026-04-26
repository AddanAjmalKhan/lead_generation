'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'

export function CtaBanner() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto">
        <div
          ref={ref}
          className={`relative rounded-[3rem] overflow-hidden border border-white/10 bg-[#1E293B] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] transition-all duration-700 ${isVisible ? 'animate-scaleIn' : 'opacity-0'}`}
        >
          {/* Animated Background Orbs */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/4 animate-orb-pulse" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/4 animate-orb-pulse" style={{ animationDelay: '2s' }} />
          
          {/* Blurred Logo Background */}
          <div className="absolute top-1/2 -right-10 -translate-y-1/2 w-[500px] h-[500px] opacity-15 blur-[2px] pointer-events-none rotate-[15deg]">
            <Image
              src="/logo.png"
              alt=""
              fill
              className="object-contain"
            />
          </div>

          {/* Spinning ring decoration */}
          <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-primary/10 animate-spin-slow pointer-events-none" />

          <div className="relative px-6 md:px-12 py-8 lg:py-10 text-center">
            {/* Badge */}
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-[0.2em] mb-4 ${isVisible ? 'animate-slideDown' : 'opacity-0'}`} style={{ animationDelay: '0.1s' }}>
              <Sparkles className="w-3 h-3 animate-pulse" />
              Growth Awaits
            </div>

            <h2
              className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-3 text-white tracking-tight leading-[1.1] ${isVisible ? 'animate-slideUp' : 'opacity-0'}`}
              style={{ animationDelay: '0.2s' }}
            >
              Ready to grow your <br className="hidden md:block" />
              <span className="gradient-text">cleaning business?</span>
            </h2>

            <p
              className={`text-base md:text-lg text-foreground/50 mb-6 max-w-2xl mx-auto leading-relaxed ${isVisible ? 'animate-slideUp' : 'opacity-0'}`}
              style={{ animationDelay: '0.35s' }}
            >
              Stop chasing leads and start closing deals. Our automated system handles the outreach, you handle the growth.
            </p>

            <div
              className={`flex flex-col sm:flex-row gap-6 justify-center items-center ${isVisible ? 'animate-scaleIn' : 'opacity-0'}`}
              style={{ animationDelay: '0.5s' }}
            >
              <Link href="/contact" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto rounded-full px-10 h-14 text-base font-bold shadow-[0_20px_50px_rgba(14,165,233,0.4)] transition-all duration-500 hover:scale-105 hover:shadow-[0_30px_70px_rgba(14,165,233,0.6)] group"
                >
                  Book a Call Today
                  <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>

            {/* Trust indicators */}
            <div
              className={`mt-6 pt-6 border-t border-white/5 grid grid-cols-1 md:grid-cols-3 gap-6 ${isVisible ? 'animate-fadeIn' : 'opacity-0'}`}
              style={{ animationDelay: '0.65s' }}
            >
              {[
                { label: 'Qualified Leads', sub: 'Pre-vetted for your services' },
                { label: 'Full Automation', sub: 'We handle all the outreach' },
                { label: 'Scale Fast', sub: 'Fill your calendar in 30 days' },
              ].map(({ label, sub }, i) => (
                <div key={i} className="flex flex-col items-center group">
                  <CheckCircle2 className="w-4 h-4 text-primary/50 group-hover:text-primary transition-colors mb-2" />
                  <div className="text-white font-bold text-base mb-1 group-hover:text-primary transition-colors">{label}</div>
                  <p className="text-foreground/40 text-xs">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

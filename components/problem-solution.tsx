'use client'

import { XCircle, CheckCircle2, ArrowRight } from 'lucide-react'
import { Button } from './ui/button'
import Link from 'next/link'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'

const problems = [
  "Spending hours chasing cold leads that never pick up",
  "Empty calendars and unpredictable monthly revenue",
  "Wasting money on ads that don't result in walkthroughs",
  "Drowning in admin work instead of growing your team"
]

const solutions = [
  "Exclusively pre-qualified leads ready to book",
  "A calendar full of high-value cleaning walkthroughs",
  "Pay only for results, not just clicks or impressions",
  "Complete hands-off outreach and appointment setting"
]

export function ProblemSolution() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <div className={`text-center mb-16 ${isVisible ? 'animate-slideDown' : 'opacity-0'}`} ref={ref}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/50 text-[10px] font-bold uppercase tracking-widest mb-4">
            The Reality
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            The <span className="text-destructive/80">problem</span> & the{' '}
            <span className="text-primary">solution</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Problem Side */}
          <div
            className={`p-10 rounded-[3rem] bg-destructive/5 border border-destructive/15 relative group hover:border-destructive/30 transition-all duration-500 hover:-translate-y-1 ${isVisible ? 'animate-slideRight' : 'opacity-0'}`}
            style={{ animationDelay: '0.1s' }}
          >
            <div className="absolute -top-5 left-10 px-5 py-1.5 bg-destructive/20 border border-destructive/30 rounded-full text-destructive text-xs font-bold uppercase tracking-wider">
              The Problem
            </div>
            <h3 className="text-2xl font-bold text-white mt-4 mb-8">
              Why most cleaning businesses{' '}
              <span className="text-destructive/80">struggle to scale</span>
            </h3>
            <ul className="space-y-5">
              {problems.map((problem, i) => (
                <li
                  key={i}
                  className={`flex items-start gap-4 text-foreground/60 ${isVisible ? 'animate-slideUp' : 'opacity-0'}`}
                  style={{ animationDelay: `${0.2 + i * 0.1}s` }}
                >
                  <XCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-1" />
                  <span className="text-base">{problem}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Solution Side */}
          <div
            className={`p-10 rounded-[3rem] bg-primary/8 border border-primary/20 relative shadow-[0_30px_60px_-15px_rgba(14,165,233,0.2)] hover:shadow-[0_40px_80px_-15px_rgba(14,165,233,0.35)] group transition-all duration-500 hover:-translate-y-1 animate-border-glow ${isVisible ? 'animate-slideLeft' : 'opacity-0'}`}
            style={{ animationDelay: '0.15s' }}
          >
            <div className="absolute -top-5 left-10 px-5 py-1.5 bg-primary border border-primary/30 rounded-full text-primary-foreground text-xs font-bold uppercase tracking-wider">
              The Solution
            </div>
            {/* Glow orb */}
            <div className="absolute top-10 right-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl animate-orb-pulse pointer-events-none" />

            <h3 className="text-2xl font-bold text-white mt-4 mb-8">
              The GrowizPro{' '}
              <span className="text-primary">Growth Engine</span>
            </h3>
            <ul className="space-y-5 mb-10">
              {solutions.map((solution, i) => (
                <li
                  key={i}
                  className={`flex items-start gap-4 text-white/90 ${isVisible ? 'animate-slideUp' : 'opacity-0'}`}
                  style={{ animationDelay: `${0.25 + i * 0.1}s` }}
                >
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <span className="text-base font-medium">{solution}</span>
                </li>
              ))}
            </ul>
            <Link href="/contact">
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-14 rounded-2xl text-lg font-bold shadow-lg transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(14,165,233,0.4)] group">
                Fix My Calendar Now
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

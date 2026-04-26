'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles, TrendingUp, Users, Calendar } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] md:min-h-screen flex items-center justify-center overflow-hidden pt-32 md:pt-48 pb-20">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-[#0F172A]/40" />
      </div>

      {/* Animated background orbs */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] rounded-full bg-primary/15 blur-[120px] animate-orb-pulse" />
        <div className="absolute bottom-1/4 -right-32 w-[600px] h-[600px] rounded-full bg-blue-600/10 blur-[140px] animate-orb-pulse" style={{ animationDelay: '2s' }} />
        {/* Floating decorative elements */}
        <div className="absolute top-40 right-[12%] w-3 h-3 rounded-full bg-primary/60 animate-float" style={{ animationDelay: '0.5s' }} />
        <div className="absolute top-60 left-[8%] w-2 h-2 rounded-full bg-white/30 animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-40 left-[15%] w-4 h-4 rounded-full bg-primary/40 animate-float-slow" style={{ animationDelay: '1.5s' }} />
        <div className="absolute bottom-60 right-[18%] w-2 h-2 rounded-full bg-white/20 animate-float" style={{ animationDelay: '2.5s' }} />
        {/* Spinning ring */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-white/5 animate-spin-slow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-primary/5 animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '30s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center space-y-10">
          {/* Headline */}
          <div className="animate-slideUp" style={{ animationDelay: '0.2s' }}>
            <h1 className="text-5xl md:text-6xl font-bold leading-[1.1] text-white tracking-tight max-w-4xl mx-auto">
              We Book Qualified{' '}
              <br />
              <span className="gradient-text">Clients for You</span>
            </h1>
          </div>

          {/* Subheadline */}
          <div className="animate-slideUp max-w-3xl space-y-4" style={{ animationDelay: '0.35s' }}>
            <p className="text-lg md:text-xl text-white/80 font-medium">
              Professional appointment setting for residential and commercial cleaning companies.
              You focus on cleaning, we handle the growth.
            </p>
            <p className="text-base text-white/45 leading-relaxed italic max-w-2xl mx-auto">
              We specialize in finding, qualifying, and booking appointments with high-value clients for your cleaning business — so your calendar is always full.
            </p>
          </div>

          {/* CTAs */}
          <div className="animate-scaleIn flex flex-col sm:flex-row gap-5 w-full sm:w-auto pt-4" style={{ animationDelay: '0.5s' }}>
            <Link href="/contact" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto rounded-full px-12 h-16 text-xl font-bold shadow-[0_20px_50px_rgba(14,165,233,0.45)] transition-all duration-500 hover:scale-105 hover:shadow-[0_25px_60px_rgba(14,165,233,0.6)] group"
              >
                Book a Free Strategy Call
                <ArrowRight className="w-6 h-6 ml-3 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="/services" className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto border-white/20 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md rounded-full px-12 h-16 text-xl font-bold transition-all duration-300 hover:border-white/40"
              >
                See How It Works
              </Button>
            </Link>
          </div>

          {/* Stats / Social Proof */}
          <div className="animate-fadeIn w-full max-w-4xl pt-12 border-t border-white/10" style={{ animationDelay: '0.7s' }}>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-white/10">
              {[
                { icon: Users, stat: '50+', label: 'Cleaning Teams' },
                { icon: TrendingUp, stat: '98%', label: 'Client ROI' },
                { icon: Calendar, stat: '2,400+', label: 'Appointments Booked' },
              ].map(({ icon: Icon, stat, label }, i) => (
                <div key={i} className="flex flex-col items-center gap-2 md:px-8 group">
                  <Icon className="w-5 h-5 text-primary/60 group-hover:text-primary transition-colors mb-1" />
                  <div className="text-3xl md:text-4xl font-bold text-white group-hover:text-primary transition-colors duration-300 animate-countUp" style={{ animationDelay: `${0.8 + i * 0.15}s` }}>
                    {stat}
                  </div>
                  <p className="text-xs text-white/40 uppercase tracking-[0.2em] font-semibold">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  )
}

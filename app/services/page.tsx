'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import Image from 'next/image'
import { WhyChooseUs } from '@/components/why-choose-us'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'
import { CheckCircle2, Search, PhoneCall, Calendar, TrendingUp, Users, ClipboardList, Mail, MessageSquare, BarChart2, Sparkles } from 'lucide-react'

const steps = [
  {
    icon: Search,
    title: 'Step 1: Market Research',
    description: 'We deep-dive into your specific local market to identify high-value residential and commercial targets that need your services.'
  },
  {
    icon: Mail,
    title: 'Step 2: Omnichannel Outreach',
    description: 'Our team launches multi-channel campaigns including professional cold calls and personalized email sequences to capture attention.'
  },
  {
    icon: Calendar,
    title: 'Step 3: Appointment Booking',
    description: 'We handle the entire qualification process. Once a lead is vetted, we book them directly into your calendar for a walkthrough or quote.'
  },
  {
    icon: TrendingUp,
    title: 'Step 4: You Close the Deal',
    description: 'You show up to the pre-qualified appointments, provide your expert quote, and add a new long-term client to your roster.'
  }
]

const targetAudience = [
  'Residential Cleaning Companies',
  'Commercial Cleaning Businesses',
  'Janitorial Services',
  'Specialized Deep Cleaning Teams',
  'Window & Exterior Cleaning Services'
]

const inclusions = [
  { icon: PhoneCall, text: 'Professional Cold Calling' },
  { icon: Mail, text: 'Custom Email Outreach' },
  { icon: MessageSquare, text: 'Persistent Follow-ups' },
  { icon: ClipboardList, text: 'CRM Updates & Management' },
  { icon: BarChart2, text: 'Detailed Weekly Reports' }
]

function AnimatedContent() {
  const { ref: stepsRef, isVisible: stepsVisible } = useScrollAnimation()
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollAnimation()

  return (
    <div className="pt-40 pb-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary/6 rounded-full blur-[140px] pointer-events-none animate-orb-pulse" />
      <div className="absolute bottom-40 left-0 w-[400px] h-[400px] bg-blue-500/4 rounded-full blur-[120px] pointer-events-none animate-orb-pulse" style={{ animationDelay: '2s' }} />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Headline & Hero Image */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-24">
          <div className="animate-slideRight">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
              <Sparkles className="w-3 h-3 animate-pulse" />
              Our Methodology
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold text-white mb-6 leading-[1.1]">
              Here&apos;s exactly how we <br />
              <span className="gradient-text">get you clients</span>
            </h1>
            <p className="text-xl text-foreground/50 max-w-lg">
              A transparent, 4-step process that puts qualified cleaning appointments directly into your calendar.
            </p>
          </div>
          
          {/* Image */}
          <div className="relative w-full max-w-[350px] lg:max-w-[450px] mx-auto lg:mx-0 lg:ml-auto rounded-[2rem] lg:rounded-[3rem] overflow-hidden shadow-2xl animate-slideLeft" style={{ animationDelay: '0.2s' }}>
            <Image
              src="/new.jpg"
              alt="Methodology"
              width={1000}
              height={1000}
              className="w-full h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent opacity-80 pointer-events-none" />
            <div className="absolute -inset-4 bg-primary/20 blur-3xl -z-10 rounded-full" />
          </div>
        </div>

        {/* Steps Grid */}
        <div ref={stepsRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-28">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div
                key={index}
                className={`relative p-8 rounded-3xl border border-white/5 bg-white/5 backdrop-blur-xl group hover:bg-white/10 hover:border-white/15 transition-all duration-500 hover:-translate-y-2 overflow-hidden ${stepsVisible ? 'animate-slideUp' : 'opacity-0'}`}
                style={{ animationDelay: `${index * 130}ms` }}
              >
                {/* Hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-400 shadow-lg group-hover:shadow-[0_0_20px_rgba(14,165,233,0.4)]">
                    <Icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-primary transition-colors">{step.title}</h3>
                  <p className="text-foreground/50 leading-relaxed text-sm group-hover:text-foreground/75 transition-colors">
                    {step.description}
                  </p>
                </div>
                <div className="absolute top-6 right-6 text-white/4 font-black text-6xl group-hover:text-primary/10 transition-colors duration-500 select-none">
                  0{index + 1}
                </div>
              </div>
            )
          })}
        </div>

        {/* Who it's for + What's included */}
        <div ref={cardsRef} className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Who It's For */}
          <div className={`p-10 rounded-[3rem] border border-white/5 bg-white/5 backdrop-blur-xl hover:border-white/10 transition-all duration-500 hover:-translate-y-1 ${cardsVisible ? 'animate-slideRight' : 'opacity-0'}`} style={{ animationDelay: '0.05s' }}>
            <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Users className="text-primary w-5 h-5" />
              </div>
              Perfect for
            </h2>
            <div className="space-y-3">
              {targetAudience.map((item, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/25 hover:bg-white/8 transition-all duration-300 group cursor-default ${cardsVisible ? 'animate-slideUp' : 'opacity-0'}`}
                  style={{ animationDelay: `${0.1 + i * 0.08}s` }}
                >
                  <CheckCircle2 className="text-primary w-5 h-5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="text-white/75 font-medium group-hover:text-white transition-colors">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* What's Included */}
          <div className={`p-10 rounded-[3rem] border border-white/5 bg-white/5 backdrop-blur-xl hover:border-white/10 transition-all duration-500 hover:-translate-y-1 ${cardsVisible ? 'animate-slideLeft' : 'opacity-0'}`} style={{ animationDelay: '0.1s' }}>
            <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center">
                <ClipboardList className="text-primary w-5 h-5" />
              </div>
              What&apos;s Included
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {inclusions.map((item, i) => {
                const Icon = item.icon
                return (
                  <div
                    key={i}
                    className={`flex flex-col gap-3 p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/25 hover:bg-white/8 transition-all duration-300 group cursor-default ${cardsVisible ? 'animate-slideUp' : 'opacity-0'}`}
                    style={{ animationDelay: `${0.15 + i * 0.08}s` }}
                  >
                    <Icon className="text-primary w-6 h-6 group-hover:scale-110 group-hover:text-primary transition-all" />
                    <span className="text-white/75 font-semibold text-sm group-hover:text-white transition-colors">{item.text}</span>
                  </div>
                )
              })}
            </div>
            <div className="mt-10 pt-8 border-t border-white/5">
              <h3 className="text-lg font-bold text-white mb-3">Why It Works</h3>
              <p className="text-foreground/50 leading-relaxed text-sm italic">
                Our proprietary process is built specifically for the cleaning industry. By combining aggressive multi-channel outreach with rigorous lead qualification, we eliminate the fluff and only deliver clients who are ready to sign.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#0F172A]">
      <Navbar />
      <AnimatedContent />
      <WhyChooseUs />
      <Footer />
    </main>
  )
}

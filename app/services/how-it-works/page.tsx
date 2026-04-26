'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { CheckCircle2, Search, PhoneCall, Calendar, TrendingUp, Users, ClipboardList, Mail, MessageSquare, BarChart2 } from 'lucide-react'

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

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen bg-[#0F172A]">
      <Navbar />
      
      <div className="pt-40 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Headline */}
          <div className="text-center mb-24">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
              Our Methodology
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8">
              Here&apos;s exactly how we <br />
              <span className="text-primary">get you clients</span>
            </h1>
          </div>

          {/* Steps Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <div key={index} className="relative p-8 rounded-3xl border border-white/5 bg-white/5 backdrop-blur-xl group hover:bg-white/10 transition-all duration-500">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 group-hover:bg-primary transition-colors duration-500">
                    <Icon className="w-8 h-8 text-primary group-hover:text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">{step.title}</h3>
                  <p className="text-foreground/50 leading-relaxed text-sm">
                    {step.description}
                  </p>
                  <div className="absolute top-8 right-8 text-white/5 font-black text-6xl group-hover:text-primary/10 transition-colors duration-500">
                    0{index + 1}
                  </div>
                </div>
              )
            })}
          </div>

          <div className="grid lg:grid-cols-2 gap-20 items-start">
            {/* Who It's For */}
            <div className="p-10 rounded-[3rem] border border-white/5 bg-white/5 backdrop-blur-xl">
              <h2 className="text-3xl font-bold text-white mb-10 flex items-center gap-4">
                <Users className="text-primary w-8 h-8" /> Perfect for
              </h2>
              <div className="space-y-4">
                {targetAudience.map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/20 transition-colors">
                    <CheckCircle2 className="text-primary w-5 h-5 flex-shrink-0" />
                    <span className="text-white/80 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* What's Included */}
            <div className="p-10 rounded-[3rem] border border-white/5 bg-white/5 backdrop-blur-xl">
              <h2 className="text-3xl font-bold text-white mb-10 flex items-center gap-4">
                <ClipboardList className="text-primary w-8 h-8" /> What&apos;s Included
              </h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {inclusions.map((item, i) => {
                  const Icon = item.icon
                  return (
                    <div key={i} className="flex flex-col gap-4 p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/20 transition-colors group">
                      <Icon className="text-primary w-6 h-6 group-hover:scale-110 transition-transform" />
                      <span className="text-white/80 font-semibold">{item.text}</span>
                    </div>
                  )
                })}
              </div>
              
              <div className="mt-12 pt-8 border-t border-white/5">
                <h3 className="text-xl font-bold text-white mb-4">Why It Works</h3>
                <p className="text-foreground/50 leading-relaxed italic">
                  Our proprietary process is built specifically for the cleaning industry. By combining aggressive multi-channel outreach with rigorous lead qualification, we eliminate the fluff and only deliver clients who are ready to sign. You get to stop being a salesperson and start being a business owner.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}

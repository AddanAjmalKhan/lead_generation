'use client'

import { useState } from 'react'
import { Plus, Minus, MessageCircle } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'
import Link from 'next/link'

const faqs = [
  {
    question: "I already have a team for sales, why do I need GrowizPro?",
    answer: "We don't replace your sales team; we supercharge them. Our system automates the most time-consuming part of the sales cycle—prospecting and initial outreach—allowing your team to focus exclusively on closing high-value cleaning contracts."
  },
  {
    question: "How do you ensure the cleaning leads are high quality?",
    answer: "Every lead goes through a rigorous qualification process. We verify their decision-making authority, budget capability, and immediate need for cleaning services before they ever touch your calendar."
  },
  {
    question: "I've tried lead gen before and it didn't work. How are you different?",
    answer: "Most agencies just send you clicks or 'maybe' leads. We focus on booked appointments (walkthroughs). If we don't put a qualified prospect in front of you, we haven't done our job. Our performance-based approach ensures our interests are perfectly aligned with your growth."
  },
  {
    question: "How soon can I expect my first booked appointment?",
    answer: "Typically, our partners see their first booked walkthroughs within the first 7-14 days of campaign launch. Our systems are pre-built for the cleaning industry, allowing us to hit the ground running immediately."
  },
  {
    question: "Do you work with residential or commercial cleaning companies?",
    answer: "We specialize in both. Whether you are looking to fill your residential schedule with recurring weekly clients or landing 6-figure commercial janitorial contracts, we have the specific outreach scripts and data to make it happen."
  },
  {
    question: "Is there a long-term contract requirement?",
    answer: "No. We believe in earning your business every single month. We offer flexible month-to-month agreements because we are confident that our results will make you want to stay for the long term."
  }
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="py-32 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Left Side: Header */}
          <div className={`max-w-md ${isVisible ? 'animate-slideRight' : 'opacity-0'}`}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
              FAQs
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
              We&apos;re Here to Answer All Your{' '}
              <span className="text-primary">Questions</span>
            </h2>
            <p className="text-lg text-foreground/50 leading-relaxed mb-10">
              Find answers to all your queries about our services and billing. If you can&apos;t find what you&apos;re looking for, please reach out to our friendly team via chat.
            </p>
            <div className="p-8 rounded-3xl bg-white/5 border border-white/5 backdrop-blur-xl hover:border-primary/20 transition-all duration-300 hover:-translate-y-1 group">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                  <MessageCircle className="w-5 h-5 text-primary group-hover:text-white" />
                </div>
                <p className="text-white font-semibold">Still have questions?</p>
              </div>
              <p className="text-sm text-foreground/40 mb-6">
                Can&apos;t find the answer you&apos;re looking for? Please chat with our friendly team.
              </p>
              <Link href="/contact">
                <button className="px-6 py-3 bg-white/10 hover:bg-primary text-white rounded-full text-sm font-bold transition-all duration-300 hover:shadow-[0_10px_20px_rgba(14,165,233,0.3)]">
                  Get in Touch →
                </button>
              </Link>
            </div>
          </div>

          {/* Right Side: Accordion */}
          <div className={`space-y-1 ${isVisible ? 'animate-slideLeft' : 'opacity-0'}`} style={{ animationDelay: '0.15s' }}>
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`group border-b border-white/5 last:border-none ${isVisible ? 'animate-slideUp' : 'opacity-0'}`}
                style={{ animationDelay: `${0.1 + index * 0.08}s` }}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full py-6 flex items-center justify-between text-left"
                >
                  <span className={`text-base md:text-lg font-bold transition-colors duration-300 pr-4 ${openIndex === index ? 'text-primary' : 'text-white group-hover:text-primary'}`}>
                    {faq.question}
                  </span>
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${
                    openIndex === index
                      ? 'bg-primary border-primary rotate-0 scale-110'
                      : 'bg-white/5 border-white/10 group-hover:border-primary/50'
                  }`}>
                    {openIndex === index ? (
                      <Minus className="w-4 h-4 text-white" />
                    ) : (
                      <Plus className="w-4 h-4 text-white/70 group-hover:text-primary" />
                    )}
                  </div>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? 'max-h-96 pb-6' : 'max-h-0'}`}
                >
                  <p className="text-foreground/50 leading-relaxed pr-12 text-base">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

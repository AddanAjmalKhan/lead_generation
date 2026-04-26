'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Phone, Mail, MapPin, Send, MessageCircle, Sparkles } from 'lucide-react'

const contactItems = [
  { icon: Phone, label: 'Call Us', value: '+1 (555) 123-4567' },
  { icon: Mail, label: 'Email Us', value: 'hello@growizpro.com' },
  { icon: MapPin, label: 'Office', value: '123 Growth Blvd, Suite 456\nSan Francisco, CA 94103', multiline: true },
]

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#0F172A]">
      <Navbar />

      <div className="relative pt-40 pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background orbs */}
        <div className="absolute top-40 left-0 w-[500px] h-[500px] bg-primary/8 rounded-full blur-[130px] pointer-events-none animate-orb-pulse" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none animate-orb-pulse" style={{ animationDelay: '2s' }} />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Headline */}
          <div className="text-center mb-20 animate-slideDown">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
              <Sparkles className="w-3 h-3 animate-pulse" />
              Get in Touch
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-slideUp" style={{ animationDelay: '0.1s' }}>
              Let&apos;s get you more <br />
              <span className="gradient-text">cleaning clients</span>
            </h1>
            <p className="text-xl text-foreground/50 max-w-2xl mx-auto animate-slideUp" style={{ animationDelay: '0.2s' }}>
              Ready to scale your business? Fill out the form below and we&apos;ll be in touch within 2 hours to discuss your growth strategy.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Contact Form */}
            <div className="lg:col-span-7 p-10 rounded-[3rem] border border-white/5 bg-white/5 backdrop-blur-xl hover:border-white/10 transition-all duration-500 animate-slideRight" style={{ animationDelay: '0.25s' }}>
              <h2 className="text-2xl font-bold text-white mb-8">Send us a message</h2>
              <form className="space-y-7">
                <div className="grid sm:grid-cols-2 gap-6">
                  {[
                    { id: 'name', label: 'Full Name', placeholder: 'John Doe', type: 'text' },
                    { id: 'email', label: 'Email Address', placeholder: 'john@example.com', type: 'email' },
                  ].map(({ id, label, placeholder, type }, i) => (
                    <div key={id} className="space-y-2 animate-slideUp" style={{ animationDelay: `${0.3 + i * 0.07}s` }}>
                      <Label htmlFor={id} className="text-white/70 font-semibold text-sm">{label}</Label>
                      <Input
                        id={id}
                        type={type}
                        placeholder={placeholder}
                        className="bg-white/5 border-white/10 text-white placeholder:text-white/20 h-14 rounded-2xl focus:border-primary focus:ring-primary/30 transition-all duration-300 hover:border-white/20"
                      />
                    </div>
                  ))}
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  {[
                    { id: 'phone', label: 'Phone Number', placeholder: '(555) 000-0000' },
                    { id: 'company', label: 'Company Name', placeholder: 'CleanPro LLC' },
                  ].map(({ id, label, placeholder }, i) => (
                    <div key={id} className="space-y-2 animate-slideUp" style={{ animationDelay: `${0.44 + i * 0.07}s` }}>
                      <Label htmlFor={id} className="text-white/70 font-semibold text-sm">{label}</Label>
                      <Input
                        id={id}
                        placeholder={placeholder}
                        className="bg-white/5 border-white/10 text-white placeholder:text-white/20 h-14 rounded-2xl focus:border-primary focus:ring-primary/30 transition-all duration-300 hover:border-white/20"
                      />
                    </div>
                  ))}
                </div>

                <div className="space-y-2 animate-slideUp" style={{ animationDelay: '0.58s' }}>
                  <Label htmlFor="message" className="text-white/70 font-semibold text-sm">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your business goals, how many clients you want, your current volume..."
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/20 min-h-[160px] rounded-2xl focus:border-primary focus:ring-primary/30 transition-all duration-300 resize-none hover:border-white/20"
                  />
                </div>

                <div className="animate-scaleIn" style={{ animationDelay: '0.65s' }}>
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-16 rounded-2xl text-lg font-bold shadow-[0_20px_40px_rgba(14,165,233,0.3)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_rgba(14,165,233,0.45)] group">
                    Submit Request
                    <Send className="ml-3 w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                  <p className="text-center text-xs text-foreground/30 mt-4">We respond within 2 hours during business hours.</p>
                </div>
              </form>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-5 space-y-6 animate-slideLeft" style={{ animationDelay: '0.3s' }}>
              {/* Info cards */}
              <div className="p-10 rounded-[3rem] border border-white/5 bg-white shadow-xl transition-all duration-500">
                <h2 className="text-xl font-bold text-slate-900 mb-8">Contact Information</h2>
                <div className="space-y-7">
                  {contactItems.map(({ icon: Icon, label, value, multiline }, i) => (
                    <div key={i} className="flex items-start gap-5 group animate-slideUp" style={{ animationDelay: `${0.35 + i * 0.1}s` }}>
                      <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:scale-110 transition-all duration-400">
                        <Icon className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <div className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">{label}</div>
                        <div className="text-slate-900 font-semibold text-base whitespace-pre-line">{value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Calendly card */}
              <div className="p-10 rounded-[3rem] border border-primary/20 bg-primary/5 backdrop-blur-xl relative overflow-hidden group hover:border-primary/40 hover:-translate-y-1 transition-all duration-500 animate-slideUp" style={{ animationDelay: '0.65s' }}>
                <div className="absolute top-0 right-0 w-40 h-40 bg-primary/15 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 animate-orb-pulse" />
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-white mb-3">Prefer to book directly?</h3>
                  <p className="text-foreground/50 text-sm mb-7">
                    Pick a time that works best for you and let&apos;s talk growth strategy together.
                  </p>
                  <Button
                    variant="outline"
                    className="w-full border-primary/40 bg-primary/10 hover:bg-primary text-white h-14 rounded-2xl font-bold transition-all duration-400 hover:shadow-[0_15px_30px_rgba(14,165,233,0.4)] group/btn"
                  >
                    Book a Call on Calendly
                    <MessageCircle className="ml-2 w-5 h-5 transition-transform group-hover/btn:scale-110" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}

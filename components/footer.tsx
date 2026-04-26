'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Facebook, Twitter, Linkedin, Instagram, ArrowUpRight } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'

const solutions = ['Lead Generation', 'Appointment Setting', 'Sales Automation', 'Growth Audit']
const companyLinks = [
  { label: 'About Us', href: '/services' },
  { label: 'Success Stories', href: '#' },
  { label: 'Our Process', href: '/services' },
  { label: 'Contact', href: '/contact' },
]

export function Footer() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <footer className="bg-white text-slate-900 relative">
      {/* Animated gradient top border */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent animate-gradient" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" ref={ref}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-10">
          {/* Brand Column */}
          <div className={`md:col-span-5 ${isVisible ? 'animate-slideRight' : 'opacity-0'}`}>
            <Link href="/" className="flex items-center mb-6 transform hover:scale-[1.02] transition-transform duration-300 w-fit">
              <Image
                src="/logo.png"
                alt="GrowizPro"
                width={320}
                height={80}
                className="h-16 w-auto"
              />
            </Link>
            <p className="text-sm text-slate-500 max-w-sm leading-relaxed mb-6">
              The precision-engineered lead generation platform for cleaning businesses that demand predictable growth.
            </p>
            <div className="flex gap-3">
              {[Linkedin, Twitter, Instagram, Facebook].map((Icon, i) => (
                <Link
                  key={i}
                  href="#"
                  className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300 group hover:scale-110 hover:shadow-[0_4px_12px_rgba(14,165,233,0.35)]"
                >
                  <Icon className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                </Link>
              ))}
            </div>
          </div>

          {/* Solutions */}
          <div className={`md:col-span-2 ${isVisible ? 'animate-slideUp' : 'opacity-0'}`} style={{ animationDelay: '0.1s' }}>
            <h3 className="text-slate-900 font-bold mb-6 uppercase tracking-widest text-xs">Solutions</h3>
            <ul className="space-y-3">
              {solutions.map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-slate-500 hover:text-primary transition-colors duration-200 flex items-center group text-sm relative"
                  >
                    <span className="relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-primary after:transition-all after:duration-300 group-hover:after:w-full">
                      {item}
                    </span>
                    <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-all duration-200 -translate-x-1 group-hover:translate-x-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className={`md:col-span-2 ${isVisible ? 'animate-slideUp' : 'opacity-0'}`} style={{ animationDelay: '0.18s' }}>
            <h3 className="text-slate-900 font-bold mb-6 uppercase tracking-widest text-xs">Company</h3>
            <ul className="space-y-3">
              {companyLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-slate-500 hover:text-primary transition-colors duration-200 flex items-center group text-sm"
                  >
                    <span className="relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-primary after:transition-all after:duration-300 group-hover:after:w-full">
                      {label}
                    </span>
                    <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-all duration-200 -translate-x-1 group-hover:translate-x-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className={`md:col-span-3 ${isVisible ? 'animate-slideLeft' : 'opacity-0'}`} style={{ animationDelay: '0.25s' }}>
            <h3 className="text-slate-900 font-bold mb-6 uppercase tracking-widest text-xs">Newsletter</h3>
            <p className="text-sm text-slate-500 mb-4">
              Get the latest growth strategies for cleaning businesses delivered to your inbox.
            </p>
            <div className="flex gap-2 p-1 rounded-full bg-slate-50 border border-slate-200 focus-within:border-primary/50 focus-within:shadow-[0_0_0_3px_rgba(14,165,233,0.1)] transition-all duration-300">
              <input
                type="email"
                placeholder="Email address"
                className="bg-transparent border-none focus:ring-0 text-sm px-4 py-2 w-full text-slate-900 outline-none placeholder:text-slate-400"
              />
              <button className="bg-primary hover:bg-primary/90 text-primary-foreground text-[10px] font-bold uppercase tracking-widest px-5 py-2 rounded-full transition-all duration-300 hover:shadow-[0_4px_12px_rgba(14,165,233,0.4)] hover:scale-105 whitespace-nowrap flex-shrink-0">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={`pt-6 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 ${isVisible ? 'animate-fadeIn' : 'opacity-0'}`} style={{ animationDelay: '0.35s' }}>
          <p className="text-sm text-slate-400">
            &copy; {new Date().getFullYear()} GrowizPro. All rights reserved.
          </p>
          <div className="flex gap-8">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((label) => (
              <Link
                key={label}
                href="#"
                className="text-xs text-slate-400 hover:text-primary transition-colors duration-200 relative group"
              >
                <span className="after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-primary after:transition-all after:duration-300 group-hover:after:w-full">
                  {label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

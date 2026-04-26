'use client'

const items = [
  { value: '250%', label: 'Avg Booking Increase' },
  { value: '50+', label: 'Cleaning Businesses' },
  { value: '2,400+', label: 'Appointments Booked' },
  { value: '14 days', label: 'To First Walkthrough' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '$0', label: 'Per Click (Results-Based)' },
  { value: '72 hrs', label: 'To Go Live' },
  { value: '30 Days', label: 'Money-Back Promise' },
]

const ticker = [...items, ...items]

export function StatsTicker() {
  return (
    <div className="py-6 bg-primary/10 border-y border-primary/20 overflow-hidden relative">
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0F172A] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0F172A] to-transparent z-10 pointer-events-none" />

      <div className="flex gap-0 w-max animate-marquee hover:[animation-play-state:paused]">
        {ticker.map((item, i) => (
          <div key={i} className="flex items-center gap-10 px-10">
            <div className="flex items-center gap-3 whitespace-nowrap">
              <span className="text-primary font-black text-lg">{item.value}</span>
              <span className="text-white/40 text-sm font-medium">{item.label}</span>
            </div>
            <span className="text-primary/30 text-xl select-none">✦</span>
          </div>
        ))}
      </div>
    </div>
  )
}

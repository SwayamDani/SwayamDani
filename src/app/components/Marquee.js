'use client'

const LINE = [
  'AI / ML',
  'Full-stack',
  'Systems',
  'Security',
  'UC San Diego',
  'Shipped products',
  'Live demos',
  'Case studies',
]

export default function Marquee() {
  const doubled = [...LINE, ...LINE]
  return (
    <section
      aria-hidden
      className="overflow-hidden border-y border-white/10 bg-[#07080c] py-5 text-white"
    >
      <div className="marquee-track gap-10 whitespace-nowrap px-4">
        {doubled.map((item, i) => (
          <span key={`${item}-${i}`} className="inline-flex items-center gap-10">
            <span
              className="text-[clamp(1.25rem,3vw,2rem)] font-medium uppercase tracking-[-0.03em]"
            >
              {item}
            </span>
            <span className="text-[#1d4ed8]">◆</span>
          </span>
        ))}
      </div>
    </section>
  )
}

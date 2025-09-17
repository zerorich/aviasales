import React, { useMemo, useRef, useState } from 'react'

const sampleTickets = [
  {
    id: 't1',
    price: '1,77 млн UZS',
    oldPrice: '2,25 млн UZS',
    from: 'Ташкент',
    to: 'Стамбул',
    date: '11 окт, сб',
    time: '03:30 — 10:35',
    duration: '9 ч в пути / 1 пересадка',
    transferCity: '3 ч Баку'
  },
  {
    id: 't2',
    price: '1,92 млн UZS',
    oldPrice: '2,60 млн UZS',
    from: 'Ташкент',
    to: 'Дубай',
    date: '15 окт, ср',
    time: '07:10 — 11:40',
    duration: '4 ч 30 м / без пересадок',
    transferCity: ''
  },
  {
    id: 't3',
    price: '1,35 млн UZS',
    oldPrice: '1,90 млн UZS',
    from: 'Самарканд',
    to: 'Алматы',
    date: '20 окт, пн',
    time: '12:45 — 14:30',
    duration: '1 ч 45 м / без пересадок',
    transferCity: ''
  },
  {
    id: 't4',
    price: '2,10 млн UZS',
    oldPrice: '2,80 млн UZS',
    from: 'Ташкент',
    to: 'Москва',
    date: '23 окт, чт',
    time: '09:20 — 12:20',
    duration: '5 ч / 1 пересадка',
    transferCity: '1 ч Астана'
  }
]

function TicketCard({ t }) {
  return (
    <div className="min-w-[320px] max-w-[320px] bg-white rounded-2xl shadow-sm px-5 py-4 mr-4 flex-shrink-0">
      <div className="flex items-baseline gap-3 mb-1">
        <div className="text-2xl font-extrabold text-black">{t.price}</div>
        {t.oldPrice ? (
          <div className="text-sm text-black/40 line-through">{t.oldPrice}</div>
        ) : null}
      </div>
      <div className="text-black font-semibold mb-3">{t.from} — {t.to}</div>
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-sky-100 grid place-items-center"></div>
          <div>
            <div className="text-sm text-black/70">{t.date}</div>
            <div className="text-xs text-black/50">{t.time}</div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-black/70">{t.duration}</div>
          {t.transferCity ? (
            <div className="text-xs text-black/40">{t.transferCity}</div>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export default function HotDeals() {
  const tickets = useMemo(() => sampleTickets, [])
  const scrollRef = useRef(null)
  const [, setTick] = useState(0)

  const scrollBy = (delta) => {
    const el = scrollRef.current
    if (!el) return
    el.scrollBy({ left: delta, behavior: 'smooth' })
    setTick((v) => v + 1)
  }

  return (
    <section className="w-[960px] mx-auto mt-10">
      <div className="rounded-3xl p-6" style={{
        background: 'linear-gradient(135deg, #7ED957 0%, #6AD3FF 100%)'
      }}>
        <div className="flex items-start justify-between">
          <div>
            <div className="text-white text-4xl leading-tight font-extrabold">Горячие билеты</div>
            <div className="text-white/90 mt-2">Скоро разберут!</div>
          </div>
          <div className="hidden md:block text-5xl"></div>
        </div>

        <div className="relative mt-4">
          <button aria-label="prev" onClick={() => scrollBy(-340)} className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white text-black shadow grid place-items-center">‹</button>
          <div ref={scrollRef} className="overflow-x-auto no-scrollbar pr-2">
            <div className="flex">
              {tickets.map((t) => (
                <TicketCard key={t.id} t={t} />
              ))}
            </div>
          </div>
          <button aria-label="next" onClick={() => scrollBy(340)} className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white text-black shadow grid place-items-center">›</button>
        </div>

        <button className="mt-5 w-full bg-white/30 hover:bg-white/35 transition text-white font-semibold py-3 rounded-2xl">Больше жарких билетов</button>
      </div>

      <SupportBanner />
    </section>
  )
}


function SupportBanner() {
  return (
    <div className="mx-auto mt-6 rounded-2xl border border-white/70 shadow-sm overflow-hidden" style={{ width: 800, height: 159 }}>
      <div className="w-full h-full bg-[#58A8F8] relative">
        <div className="absolute inset-0 p-4 pr-40 flex flex-col justify-between">
          <div className="text-white font-semibold leading-snug">
            Круглосуточная поддержка Aviasales.uz
            <br />
            в Узбекистане
          </div>
          <button className="w-[260px] h-10 bg-white rounded-full flex items-center justify-start gap-3 pl-3 text-sm text-black shadow">
            <span className="w-6 h-6 rounded-full bg-black text-white grid place-items-center">☎</span>
            <span>+998 71 230 80 71</span>
          </button>
        </div>
        <div className="absolute right-0 bottom-0 h-full w-[180px] grid place-items-end pr-3 pb-2">
          <div className="w-[140px] h-[140px] rounded-b-3xl rounded-tl-full bg-white/90 grid place-items-center text-6xl">👨‍💼</div>
        </div>
      </div>
    </div>
  )
}


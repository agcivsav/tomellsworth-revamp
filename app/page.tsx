'use client';
import Link from 'next/link';
import { useState } from 'react';
import OptInModal from '@/components/OptInModal';

const webSeriesVideos = [
  { id: 'gFG-sFeZqbw', title: 'Bird Scooters on the Brink of Bankruptcy' },
  { id: 'QwV2z9eyQws', title: 'Snapchat is in Trouble' },
  { id: 'placeholder3', title: 'Why Most Startups Fail in Year 3' },
  { id: 'placeholder4', title: 'The Numbers Behind Big Tech Layoffs' },
];

const ctaBlocks = [
  {
    tag: 'Consulting',
    href: '/consulting',
    title: 'Bet-David Consulting',
    desc: 'Get strategic guidance from the Bet-David Consulting network. Submit your inquiry and a member of the team will follow up.',
    cta: 'Submit a Consulting Inquiry',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    accent: 'gold',
  },
  {
    tag: 'Event',
    href: '/vault-2026',
    title: 'Vault 2026',
    desc: 'Secure your seat at the premier business strategy event of the year. Limited tickets available.',
    cta: 'Get Your Ticket',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
      </svg>
    ),
    accent: 'crimson',
  },
  {
    tag: 'Predictions',
    href: '/predictions',
    title: 'Kalshi Predictions',
    desc: 'Tom calls the market moves before they happen. Track his active Kalshi predictions and follow his edge.',
    cta: 'See Live Predictions',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    accent: 'gold',
  },
];

const stats = [
  { num: '30+', label: 'Years in Business Strategy' },
  { num: 'CSO', label: 'PHP Agency' },
  { num: '1M+', label: 'Views on Biz Doc Content' },
  { num: '500+', label: 'Companies Advised' },
];

export default function HomePage() {
  const [unlocked, setUnlocked] = useState(false);

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        {/* Background grid */}
        <div className="absolute inset-0 bg-ink" style={{backgroundImage:'radial-gradient(rgba(201,168,76,0.06) 1px,transparent 1px)',backgroundSize:'40px 40px'}} />
        {/* Gold glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold/5 blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/20 rounded-full px-4 py-1.5 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              <span className="text-gold text-xs font-semibold tracking-wide">CSO at PHP Agency &bull; Bet-David Network</span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-6">
              Business clarity<br />
              <span className="gold-text">for leaders who</span><br />
              mean business.
            </h1>

            <p className="text-white/50 text-lg max-w-xl leading-relaxed mb-10">
              Tom Ellsworth — The Biz Doc. Executive strategist, advisor to CEOs, and weekly voice on what the numbers actually mean for your business.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link href="/consulting" className="btn-gold">
                Work With Tom
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </Link>
              <Link href="/vault-2026" className="btn-red">
                Vault 2026 Tickets
              </Link>
              <Link href="/predictions" className="btn-outline">
                Kalshi Predictions
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/20 text-xs">
          <span>Scroll</span>
          <svg className="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" /></svg>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-ink-border bg-ink-soft py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x divide-ink-border">
            {stats.map((s) => (
              <div key={s.label} className="text-center md:px-8">
                <div className="font-display text-3xl font-bold gold-text">{s.num}</div>
                <div className="text-white/40 text-xs uppercase tracking-widest mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Blocks */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-label text-center">What Tom Offers</div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white text-center mb-3">
          Three ways to work with, <span className="gold-text">follow, or learn from</span> Tom
        </h2>
        <p className="text-white/40 text-center max-w-xl mx-auto mb-12">Strategy, predictions, and live events — all in one place.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ctaBlocks.map((block) => (
            <div key={block.title} className="card flex flex-col group hover:border-gold/20 transition-colors">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${block.accent === 'crimson' ? 'bg-crimson/10 text-crimson' : 'bg-gold/10 text-gold'}`}>
                {block.icon}
              </div>
              <div className="section-label">{block.tag}</div>
              <h3 className="text-white font-bold text-xl mb-2">{block.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed flex-1 mb-6">{block.desc}</p>
              <Link href={block.href} className={block.accent === 'crimson' ? 'btn-red text-sm' : 'btn-gold text-sm'}>
                {block.cta}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Web Series — Numbers Scream */}
      <section className="py-20 border-t border-ink-border bg-ink-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="section-label">Web Series</div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                Numbers Scream<br /><span className="gold-text">with Tom Ellsworth</span>
              </h2>
            </div>
            <a
              href="https://www.youtube.com/playlist?list=PLFa0bDwXvBlDiQcNBDk06-zWIHOPb5LA1"
              target="_blank" rel="noopener noreferrer"
              className="btn-outline shrink-0"
            >
              Full Playlist on YouTube
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {webSeriesVideos.map((v, i) => (
              <a
                key={v.id}
                href={v.id.startsWith('placeholder') ? 'https://www.youtube.com/playlist?list=PLFa0bDwXvBlDiQcNBDk06-zWIHOPb5LA1' : `https://www.youtube.com/watch?v=${v.id}`}
                target="_blank" rel="noopener noreferrer"
                className="group relative overflow-hidden rounded-xl border border-ink-border hover:border-gold/30 transition-all"
              >
                {/* Thumbnail */}
                <div className="relative aspect-video bg-ink-card overflow-hidden">
                  {!v.id.startsWith('placeholder') ? (
                    <img
                      src={`https://img.youtube.com/vi/${v.id}/hqdefault.jpg`}
                      alt={v.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-ink-card to-ink-soft">
                      <span className="text-white/10 font-display text-4xl font-bold">NS</span>
                    </div>
                  )}
                  {/* Play button overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/10 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:bg-gold/80 transition-colors">
                      <svg className="w-4 h-4 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                    </div>
                  </div>
                  {/* Episode badge */}
                  <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-sm text-white/70 text-xs px-2 py-0.5 rounded font-medium">
                    EP {i + 1}
                  </div>
                </div>
                <div className="p-3">
                  <p className="text-white/80 text-sm font-medium leading-snug line-clamp-2">{v.title}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Blurred / Gated Insider Content */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-label text-center">Insider Access</div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white text-center mb-3">
          Tom&apos;s private take on <span className="gold-text">what most miss</span>
        </h2>
        <p className="text-white/40 text-center max-w-xl mx-auto mb-12">Unlock Tom&apos;s unfiltered breakdown of current market signals, business strategy, and predictions — not published anywhere else.</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: teaser cards (blurred) */}
          <div className="space-y-4">
            {[
              { label: 'Strategy Note', title: 'Why the next 18 months will separate real operators from pretenders', date: 'May 2026' },
              { label: 'Market Signal', title: 'Three companies Tom is watching closely on Kalshi right now', date: 'May 2026' },
              { label: 'Insider Take', title: 'What Vault 2026 speakers said that won\'t be in the recap', date: 'June 2026' },
            ].map((item) => (
              <div key={item.title} className="relative rounded-xl border border-ink-border overflow-hidden">
                {/* Blurred content */}
                <div className={`p-5 ${!unlocked ? 'blur-sm select-none pointer-events-none' : ''}`}>
                  <div className="section-label mb-1">{item.label}</div>
                  <h4 className="text-white font-semibold text-base mb-1">{item.title}</h4>
                  <p className="text-white/30 text-sm">{item.date}</p>
                  <p className="text-white/40 text-sm mt-3 leading-relaxed">
                    Lorem ipsum dolor sit amet consectetur. Vestibulum at mauris cursus etiam. Cras tortor nunc duis lobortis lorem ultricies...
                  </p>
                </div>
                {!unlocked && (
                  <div className="absolute inset-0 bg-ink/40 backdrop-blur-[2px] flex items-center justify-center">
                    <div className="flex items-center gap-2 bg-ink-card border border-gold/20 rounded-lg px-3 py-2">
                      <svg className="w-4 h-4 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                      <span className="text-gold text-xs font-semibold">Unlock to Read</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right: opt-in gate or unlocked message */}
          <div className="flex items-center justify-center">
            {unlocked ? (
              <div className="card text-center max-w-sm w-full">
                <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-2">You&apos;re In</h3>
                <p className="text-white/40 text-sm mb-4">Tom&apos;s insider content is now unlocked. Check your inbox for the full breakdown.</p>
                <Link href="/consulting" className="btn-gold text-sm">
                  Work Directly With Tom
                </Link>
              </div>
            ) : (
              <OptInModal
                onSuccess={() => setUnlocked(true)}
                title="Unlock Tom's Insider Notes"
                description="Phone + email required. Delivered directly — no social algorithm."
              />
            )}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 border-t border-ink-border">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="section-label">Newsletter</div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-3">
            The Biz Doc <span className="gold-text">Weekly Briefing</span>
          </h2>
          <p className="text-white/40 mb-8">Business strategy, predictions, and straight talk. No fluff. Every week.</p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Your email address" className="input-dark flex-1" />
            <button type="submit" className="btn-gold shrink-0">Subscribe</button>
          </form>
          <p className="text-white/20 text-xs mt-4">Join 10,000+ business leaders. Unsubscribe anytime.</p>
        </div>
      </section>
    </>
  );
}

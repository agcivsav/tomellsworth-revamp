'use client';
import { useState } from 'react';

export default function Vault2026Page() {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-ink" style={{backgroundImage:'radial-gradient(rgba(230,57,70,0.05) 1px,transparent 1px)',backgroundSize:'40px 40px'}} />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-crimson/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-crimson/10 border border-crimson/20 rounded-full px-4 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-crimson animate-pulse" />
            <span className="text-crimson text-xs font-semibold tracking-wide">Tickets Now Available — Limited Seats</span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight">
            VAULT<br /><span className="gold-text">2026</span>
          </h1>
          <p className="text-white/50 text-xl mb-2">The premier business strategy event of the year.</p>
          <p className="text-white/30 text-base max-w-2xl mx-auto mb-10">
            One room. Top operators. Unfiltered strategy conversations. Tom Ellsworth and the Bet-David network bring together the leaders shaping the next decade of business.
          </p>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="max-w-md mx-auto">
              <div className="card p-6 text-left">
                <h3 className="text-white font-bold text-lg mb-4 text-center">Reserve Your Seat</h3>
                <div className="space-y-3">
                  <input type="email" required placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} className="input-dark" />
                  <input type="tel" required placeholder="Phone number" value={phone} onChange={(e) => setPhone(e.target.value)} className="input-dark" />
                  <button type="submit" className="btn-red w-full">
                    Get My Vault 2026 Ticket
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </button>
                </div>
                <p className="text-white/20 text-xs text-center mt-3">You will be contacted with ticket confirmation and pricing details.</p>
              </div>
            </form>
          ) : (
            <div className="card max-w-md mx-auto text-center py-10">
              <div className="w-14 h-14 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-display text-2xl font-bold text-white mb-2">You&apos;re on the list</h3>
              <p className="text-white/40 text-sm">Watch your inbox for ticket details and event information.</p>
            </div>
          )}
        </div>
      </section>

      {/* What to expect */}
      <section className="py-20 border-t border-ink-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="section-label text-center">What to Expect</div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white text-center mb-12">
            Built for operators, <span className="gold-text">not spectators.</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: '🎤', title: 'World-Class Speakers', desc: 'Leaders from the Bet-David network and beyond. Real strategy, no fluff.' },
              { icon: '🤝', title: 'High-Value Networking', desc: 'Rooms full of operators doing real revenue. Every conversation is worth the trip.' },
              { icon: '📊', title: 'Actionable Frameworks', desc: 'Tom\'s signature breakdown of what the numbers mean — and what you should do about it.' },
            ].map((item) => (
              <div key={item.title} className="card text-center">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-white/40 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Urgency strip */}
      <section className="py-8 bg-crimson/10 border-y border-crimson/20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="text-white font-semibold">
            <span className="text-crimson font-bold">Seats are limited.</span> Vault 2026 fills fast — every past event has sold out. Don&apos;t wait.
          </p>
        </div>
      </section>
    </>
  );
}

'use client';
import { useState } from 'react';
import BlurGate from '@/components/BlurGate';

const predictions = [
  { market: 'Will a major US tech company acquire a social media platform by Q4 2026?', tom: 'YES', odds: '+140', status: 'active', insight: 'The consolidation pressure is undeniable. Watch the balance sheets.' },
  { market: 'Will US GDP growth exceed 2.5% in 2026?', tom: 'NO', odds: '+220', status: 'active', insight: 'The consumer debt overhang makes this a tough number to hit.' },
  { market: 'Will a major airline file for bankruptcy protection in 2026?', tom: 'YES', odds: '+380', status: 'active', insight: 'Cost structures haven\'t adapted. One bad quarter triggers it.' },
  { market: 'Will the S&P 500 finish 2026 higher than 2025?', tom: 'YES', odds: '-150', status: 'closed', insight: 'Strong earnings season offset macro headwinds.' },
];

export default function PredictionsPage() {
  const [unlocked, setUnlocked] = useState(false);

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-ink" style={{backgroundImage:'radial-gradient(rgba(201,168,76,0.04) 1px,transparent 1px)',backgroundSize:'40px 40px'}} />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/20 rounded-full px-4 py-1.5 mb-6">
            <span className="text-gold text-xs font-semibold tracking-wide">Live on Kalshi</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            Tom&apos;s Kalshi<br /><span className="gold-text">Predictions</span>
          </h1>
          <p className="text-white/50 text-lg max-w-2xl mx-auto mb-6">
            Tom puts conviction behind his analysis. Track his active positions on Kalshi — the leading prediction market — and see where he&apos;s placing his edge.
          </p>
          <a href="https://kalshi.com" target="_blank" rel="noopener noreferrer" className="btn-outline">
            View on Kalshi
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
          </a>
        </div>
      </section>

      {/* Predictions table */}
      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6">
        <div className="section-label">Active Positions</div>
        <h2 className="font-display text-2xl font-bold text-white mb-8">Tom&apos;s current market calls</h2>

        <div className="space-y-4">
          {predictions.map((p, i) => (
            <div key={i} className={`card group relative overflow-hidden ${p.status === 'closed' ? 'opacity-50' : ''}`}>
              {/* Blur gate for insight text */}
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded ${p.status === 'active' ? 'bg-gold/10 text-gold' : 'bg-white/5 text-white/30'}`}>
                      {p.status}
                    </span>
                    <span className="text-white/20 text-xs">Kalshi Market</span>
                  </div>
                  <p className="text-white font-medium text-sm leading-snug mb-1">{p.market}</p>

                  {/* Tom's insight — gated */}
                  <div className="relative mt-2">
                    <p className={`text-white/40 text-xs italic leading-relaxed ${!unlocked ? 'blur-sm select-none' : ''}`}>
                      &ldquo;{p.insight}&rdquo;
                    </p>
                    {!unlocked && (
                      <div className="absolute inset-0 flex items-center">
                        <span className="text-gold/60 text-xs font-semibold">🔒 Unlock Tom&apos;s insight below</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  <div className={`text-2xl font-bold font-display ${p.tom === 'YES' ? 'text-emerald-400' : 'text-crimson'}`}>{p.tom}</div>
                  <div className="text-white/30 text-xs">Tom&apos;s Call</div>
                  <div className="text-gold text-sm font-semibold mt-1">{p.odds}</div>
                  <div className="text-white/20 text-xs">Odds</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gate / Opt-in */}
      {!unlocked && (
        <section className="py-16 border-t border-ink-border">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <p className="text-white/40 text-sm text-center mb-6">Tom&apos;s full analysis and new prediction alerts are gated below.</p>
            <BlurGate
              bgImage="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1400&q=80"
              height="h-[420px]"
              title="Unlock Tom's Full Analysis"
              description="Get his reasoning behind each call — plus alerts when new Kalshi positions open."
              onUnlock={() => setUnlocked(true)}
            />
          </div>
        </section>
      )}

      {/* Disclaimer */}
      <section className="py-10">
        <div className="max-w-3xl mx-auto px-4">
          <p className="text-white/20 text-xs text-center leading-relaxed">
            Prediction markets involve financial risk. Tom&apos;s positions are shared for informational and entertainment purposes only. This is not financial advice. Past performance does not guarantee future results.
          </p>
        </div>
      </section>
    </>
  );
}

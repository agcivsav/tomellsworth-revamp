import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'About Tom Ellsworth — The Biz Doc' };

export default function AboutPage() {
  return (
    <>
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-ink" style={{backgroundImage:'radial-gradient(rgba(201,168,76,0.04) 1px,transparent 1px)',backgroundSize:'40px 40px'}} />
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-gold/4 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Photo placeholder */}
            <div className="order-2 lg:order-1">
              <div className="relative">
                <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-ink-card to-ink-soft border border-ink-border flex items-center justify-center overflow-hidden">
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-full bg-gold/10 border-2 border-gold/20 flex items-center justify-center mx-auto mb-4">
                      <span className="font-display text-3xl font-bold text-gold">TE</span>
                    </div>
                    <p className="text-white/20 text-sm">Photo coming soon</p>
                  </div>
                </div>
                {/* Gold accent border */}
                <div className="absolute -bottom-3 -right-3 w-24 h-24 rounded-xl border-2 border-gold/20 -z-10" />
              </div>
            </div>

            {/* Content */}
            <div className="order-1 lg:order-2">
              <div className="section-label">About Tom</div>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4 leading-tight">
                The Biz Doc<br /><span className="gold-text">is a teacher first.</span>
              </h1>
              <div className="space-y-4 text-white/50 leading-relaxed">
                <p>
                  At my core, I am a teacher, mentor and business driver. I am a regular guy who has worked in business at every level — from selling to the C-suite, building teams, fixing operations, and driving growth.
                </p>
                <p>
                  My credo: <span className="text-white/80 font-semibold">leave people and businesses better than I found them.</span>
                </p>
                <p>
                  Currently I am privileged to work with Patrick Bet-David on the C-Level executive team in the role of Chief Strategy Officer at PHP Agency, a tech-enabled field marketing organization life insurance agency.
                </p>
                <p>
                  Through the Bet-David Consulting network, I work directly with founders and CEOs to bring the same rigor I apply at PHP Agency to their scaling challenges.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 mt-8">
                <Link href="/consulting" className="btn-gold">Work With Tom</Link>
                <a href="https://minnect.com/find-an-expert/thomas-ellsworth/" target="_blank" rel="noopener noreferrer" className="btn-outline">
                  Book on Minnect
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Media / Content */}
      <section className="py-20 border-t border-ink-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="section-label text-center">Content</div>
          <h2 className="font-display text-3xl font-bold text-white text-center mb-10">
            Find Tom across <span className="gold-text">every platform</span>
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'YouTube', sub: 'The Biz Doc Channel', href: 'https://youtube.com/playlist?list=PLw4s_zB_R7I0zKskuMdmt2Tx26QiMSHlq' },
              { label: 'Substack', sub: 'Biz Doc Newsletter', href: 'https://thebizdoc.substack.com/' },
              { label: 'Podcast', sub: 'The Biz Doc Podcast', href: 'https://podcasts.apple.com/gb/podcast/the-biz-doc-podcast/id1676949028' },
              { label: 'Minnect', sub: '1-on-1 Consulting', href: 'https://minnect.com/find-an-expert/thomas-ellsworth/' },
            ].map((item) => (
              <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer"
                className="card text-center hover:border-gold/20 transition-colors group">
                <div className="font-bold text-white group-hover:text-gold transition-colors">{item.label}</div>
                <div className="text-white/30 text-xs mt-1">{item.sub}</div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

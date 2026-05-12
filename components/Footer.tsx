import Link from 'next/link';

const socials = [
  { label: 'YouTube', href: 'https://youtube.com/playlist?list=PLw4s_zB_R7I0zKskuMdmt2Tx26QiMSHlq', icon: 'M23 7s-.3-1.9-1.2-2.7c-1.1-1.2-2.4-1.2-3-1.3C16.2 3 12 3 12 3s-4.2 0-6.8.1c-.6.1-1.9.1-3 1.3C1.3 5.1 1 7 1 7S.7 9.1.7 11.2v2c0 2.1.3 4.2.3 4.2s.3 1.9 1.2 2.7c1.1 1.2 2.6 1.2 3.3 1.2C7.2 21.4 12 21.5 12 21.5s4.2 0 6.8-.2c.6-.1 1.9-.1 3-1.3.9-.8 1.2-2.7 1.2-2.7s.3-2.1.3-4.2v-2C23.3 9.1 23 7 23 7zM9.7 14.7V9.3l5.4 2.7-5.4 2.7z' },
  { label: 'X / Twitter', href: 'https://twitter.com/TomEllsworth', icon: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
  { label: 'Instagram', href: 'https://www.instagram.com/ellsworth.thomas/', icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' },
];

export default function Footer() {
  return (
    <footer className="border-t border-ink-border bg-ink-soft mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-9 h-9 rounded-full bg-gold flex items-center justify-center text-black font-bold text-sm">TE</span>
              <div>
                <div className="font-display font-bold text-white">Tom Ellsworth</div>
                <div className="text-gold/60 text-xs tracking-widest uppercase">The Biz Doc</div>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed">Business strategist, executive advisor, and Chief Strategy Officer at PHP Agency.</p>
          </div>

          {/* Links */}
          <div>
            <div className="text-gold text-xs font-bold uppercase tracking-widest mb-4">Navigate</div>
            <div className="flex flex-col gap-2">
              {[
                { href: '/about', label: 'About Tom' },
                { href: '/consulting', label: 'Consulting' },
                { href: '/vault-2026', label: 'Vault 2026' },
                { href: '/predictions', label: 'Kalshi Predictions' },
                { href: 'https://thebizdoc.substack.com/', label: 'Substack', ext: true },
                { href: 'https://minnect.com/find-an-expert/thomas-ellsworth/', label: 'Minnect', ext: true },
              ].map((l) => (
                <Link key={l.href} href={l.href} target={l.ext ? '_blank' : undefined} className="text-white/40 hover:text-white/80 text-sm transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <div className="text-gold text-xs font-bold uppercase tracking-widest mb-4">Follow</div>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-ink-card border border-ink-border flex items-center justify-center text-white/40 hover:text-white hover:border-gold/30 transition-all"
                  aria-label={s.label}>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d={s.icon} />
                  </svg>
                </a>
              ))}
            </div>
            <div className="mt-6">
              <Link href="https://links.tomellsworth.com" className="text-gold/60 hover:text-gold text-sm transition-colors">
                links.tomellsworth.com →
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-ink-border flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-white/25 text-xs">&copy; {new Date().getFullYear()} Tom Ellsworth. All rights reserved.</p>
          <p className="text-white/25 text-xs">The Biz Doc</p>
        </div>
      </div>
    </footer>
  );
}

'use client';
import Link from 'next/link';
import { useState } from 'react';

const links = [
  { href: '/about', label: 'About' },
  { href: '/consulting', label: 'Consulting' },
  { href: '/vault-2026', label: 'Vault 2026' },
  { href: '/predictions', label: 'Predictions' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-ink-border bg-ink/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <span className="w-8 h-8 rounded-full bg-gold flex items-center justify-center text-black font-bold text-sm">TE</span>
          <span className="font-display font-bold text-white tracking-tight">Tom Ellsworth</span>
          <span className="hidden sm:block text-gold/60 text-xs font-semibold tracking-widest uppercase">The Biz Doc</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm text-white/60 hover:text-white transition-colors font-medium">
              {l.label}
            </Link>
          ))}
          <Link href="/consulting" className="btn-gold text-xs px-4 py-2">
            Work With Tom
          </Link>
        </nav>

        {/* Mobile menu toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-white/70 hover:text-white p-1">
          {open ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-ink-soft border-t border-ink-border px-4 py-4 flex flex-col gap-3">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-white/70 hover:text-white font-medium py-2">
              {l.label}
            </Link>
          ))}
          <Link href="/consulting" onClick={() => setOpen(false)} className="btn-gold text-sm mt-2 text-center">
            Work With Tom
          </Link>
        </div>
      )}
    </header>
  );
}

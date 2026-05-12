'use client';
import { useState } from 'react';

export default function ConsultingPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', revenue: '', challenge: '' });

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: wire to Bet-David Consulting CRM / sales team endpoint
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-ink" style={{backgroundImage:'radial-gradient(rgba(201,168,76,0.04) 1px,transparent 1px)',backgroundSize:'40px 40px'}} />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/20 rounded-full px-4 py-1.5 mb-6">
            <span className="text-gold text-xs font-semibold tracking-wide">Bet-David Consulting Network</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            Strategic clarity for<br /><span className="gold-text">leaders who are serious.</span>
          </h1>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Tom Ellsworth works directly with CEOs, founders, and executive teams through Bet-David Consulting. If your company is ready to scale with intention, this is where it starts.
          </p>
        </div>
      </section>

      {/* Trust signals */}
      <section className="py-10 border-y border-ink-border bg-ink-soft">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { label: 'Years Advising', val: '30+' },
              { label: 'Role', val: 'CSO, PHP Agency' },
              { label: 'Network', val: 'Bet-David Consulting' },
              { label: 'Focus', val: 'Scale & Strategy' },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-display text-2xl font-bold gold-text">{s.val}</div>
                <div className="text-white/30 text-xs uppercase tracking-widest mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-20 max-w-3xl mx-auto px-4 sm:px-6">
        {submitted ? (
          <div className="card text-center py-14">
            <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center mx-auto mb-6">
              <svg className="w-7 h-7 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="font-display text-3xl font-bold text-white mb-3">Inquiry Received</h2>
            <p className="text-white/50 max-w-sm mx-auto">A member of the Bet-David Consulting sales team will be in touch within 1-2 business days.</p>
          </div>
        ) : (
          <>
            <div className="text-center mb-10">
              <div className="section-label">Consulting Inquiry</div>
              <h2 className="font-display text-3xl font-bold text-white">Tell us about your business</h2>
              <p className="text-white/40 mt-2 text-sm">All inquiries are reviewed. Qualified leaders will be connected with Tom or a Bet-David Consulting advisor.</p>
            </div>

            <form onSubmit={handleSubmit} className="card space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-white/50 text-xs uppercase tracking-widest block mb-1.5">Full Name *</label>
                  <input type="text" required value={form.name} onChange={set('name')} placeholder="Jane Smith" className="input-dark" />
                </div>
                <div>
                  <label className="text-white/50 text-xs uppercase tracking-widest block mb-1.5">Email *</label>
                  <input type="email" required value={form.email} onChange={set('email')} placeholder="jane@company.com" className="input-dark" />
                </div>
                <div>
                  <label className="text-white/50 text-xs uppercase tracking-widest block mb-1.5">Phone *</label>
                  <input type="tel" required value={form.phone} onChange={set('phone')} placeholder="+1 (555) 000-0000" className="input-dark" />
                </div>
                <div>
                  <label className="text-white/50 text-xs uppercase tracking-widest block mb-1.5">Company Name *</label>
                  <input type="text" required value={form.company} onChange={set('company')} placeholder="Acme Corp" className="input-dark" />
                </div>
              </div>

              <div>
                <label className="text-white/50 text-xs uppercase tracking-widest block mb-1.5">Annual Revenue Range</label>
                <select value={form.revenue} onChange={set('revenue')} className="input-dark">
                  <option value="">Select range</option>
                  <option>Under $1M</option>
                  <option>$1M – $5M</option>
                  <option>$5M – $25M</option>
                  <option>$25M – $100M</option>
                  <option>$100M+</option>
                </select>
              </div>

              <div>
                <label className="text-white/50 text-xs uppercase tracking-widest block mb-1.5">What is the primary challenge you need help with? *</label>
                <textarea
                  required
                  rows={4}
                  value={form.challenge}
                  onChange={set('challenge')}
                  placeholder="Describe your situation, goal, or challenge in a few sentences..."
                  className="input-dark resize-none"
                />
              </div>

              <button type="submit" className="btn-gold w-full">
                Submit Consulting Inquiry
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </button>
              <p className="text-white/20 text-xs text-center">By submitting, you agree to be contacted by the Bet-David Consulting team. No spam.</p>
            </form>
          </>
        )}
      </section>
    </>
  );
}

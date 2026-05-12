'use client';
import { useState } from 'react';

interface Props {
  onSuccess: () => void;
  title?: string;
  description?: string;
}

export default function OptInModal({ onSuccess, title = 'Unlock Exclusive Content', description = 'Enter your details below to get instant access.' }: Props) {
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || phone.length < 7) {
      setError('Please enter a valid email and phone number.');
      return;
    }
    setLoading(true);
    // Simulate async opt-in (wire to CRM later)
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    onSuccess();
  };

  return (
    <div className="bg-ink-card border border-gold/20 rounded-2xl p-6 sm:p-8 max-w-md w-full mx-auto shadow-2xl">
      {/* Lock icon */}
      <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center mx-auto mb-4">
        <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      </div>

      <h3 className="font-display text-xl font-bold text-white text-center mb-1">{title}</h3>
      <p className="text-white/40 text-sm text-center mb-6">{description}</p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="input-dark"
          required
        />
        <input
          type="tel"
          placeholder="Your phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="input-dark"
          required
        />
        {error && <p className="text-crimson text-xs">{error}</p>}
        <button type="submit" disabled={loading} className="btn-gold w-full mt-1">
          {loading ? 'Unlocking...' : 'Unlock Now — Free'}
        </button>
      </form>

      <p className="text-white/20 text-xs text-center mt-4">No spam. Unsubscribe anytime. Your info is never sold.</p>
    </div>
  );
}

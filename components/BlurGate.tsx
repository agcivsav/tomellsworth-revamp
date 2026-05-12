'use client';
import { useState } from 'react';

interface Props {
  /** Full-width background image URL — will be blurred + darkened */
  bgImage: string;
  /** Optional short video URL (mp4). Takes priority over image if provided. */
  bgVideo?: string;
  /** Height of the gate section */
  height?: string;
  title?: string;
  description?: string;
  onUnlock: () => void;
}

export default function BlurGate({
  bgImage,
  bgVideo,
  height = 'h-[500px]',
  title = 'Unlock Exclusive Access',
  description = 'Enter your phone + email to access this content — no spam, ever.',
  onUnlock,
}: Props) {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || phone.replace(/\D/g, '').length < 7) {
      setError('Enter a valid email and phone number.');
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    onUnlock();
  };

  return (
    <div className={`relative ${height} w-full overflow-hidden rounded-2xl`}>
      {/* Blurred background */}
      {bgVideo ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover scale-110"
          style={{ filter: 'blur(18px) brightness(0.35)' }}
        >
          <source src={bgVideo} type="video/mp4" />
        </video>
      ) : (
        <img
          src={bgImage}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover scale-110"
          style={{ filter: 'blur(18px) brightness(0.3)' }}
        />
      )}

      {/* Color gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />

      {/* Gold top border accent */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A84C]/60 to-transparent" />

      {/* Lock icon — top center */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/50 backdrop-blur-sm border border-[#C9A84C]/20 rounded-full px-4 py-1.5">
        <svg className="w-3.5 h-3.5 text-[#C9A84C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
        <span className="text-[#C9A84C] text-xs font-semibold tracking-wide">Members Only</span>
      </div>

      {/* Centered opt-in card */}
      <div className="absolute inset-0 flex items-center justify-center px-4">
        <div className="w-full max-w-sm bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
          {/* Heading */}
          <h3 className="font-['Playfair_Display',Georgia,serif] text-xl font-bold text-white text-center mb-1">
            {title}
          </h3>
          <p className="text-white/40 text-xs text-center mb-5 leading-relaxed">{description}</p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-white/5 border border-white/10 text-white placeholder-white/25 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#C9A84C]/40 transition-colors"
            />
            <input
              type="tel"
              placeholder="Phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="w-full bg-white/5 border border-white/10 text-white placeholder-white/25 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#C9A84C]/40 transition-colors"
            />
            {error && <p className="text-red-400 text-xs">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#C9A84C] hover:brightness-110 text-black font-bold text-sm py-2.5 rounded-lg transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <span className="animate-pulse">Unlocking...</span>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
                  </svg>
                  Unlock Free Access
                </>
              )}
            </button>
          </form>
          <p className="text-white/15 text-xs text-center mt-3">No spam. Unsubscribe anytime.</p>
        </div>
      </div>
    </div>
  );
}

import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C9A84C',
          light: '#E2C077',
          dark: '#A07830',
        },
        ink: {
          DEFAULT: '#0A0B0E',
          soft: '#111318',
          card: '#161820',
          border: 'rgba(255,255,255,0.07)',
        },
        crimson: '#E63946',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C9A84C 0%, #E2C077 50%, #A07830 100%)',
        'dark-gradient': 'linear-gradient(180deg, #0A0B0E 0%, #111318 100%)',
      },
    },
  },
  plugins: [],
};

export default config;

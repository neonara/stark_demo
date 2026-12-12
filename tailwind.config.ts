/** Tokens copied from the STARK design export (inline styles → theme). */
import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#18233b', 2: '#3a4660' },
        // design uses #71809b / #5b6880 for secondary text (≈4.0:1 on white); the app darkens
        // them slightly to honour the 4.5:1 requirement – see docs/DECISIONS.md (D-A11Y-1)
        muted: { DEFAULT: '#5f6d88', design: '#71809b' },
        th: '#5b6880',
        line: { DEFAULT: '#e3e8f1', 2: '#edf0f5' },
        brand: { DEFAULT: '#3f65ae', dark: '#315493', soft: '#edf3ff' },
        sun: { DEFAULT: '#f6c344', soft: '#fff7dc', ink: '#7a5a00' },
        ok: { DEFAULT: '#168760', soft: '#e9f8f2' },
        violet: { DEFAULT: '#7f64c5', soft: '#f1edfb' },
        danger: { DEFAULT: '#c3454e', soft: '#fff0f1' },
        warn: { DEFAULT: '#d78a24', soft: '#fff5e6', ink: '#8a5414' },
        slate: { soft: '#eef1f6' },
        navy: { DEFAULT: '#0d1832', 2: '#15264a', 3: '#13244a' },
        // fixed series colours (never change – business rule)
        series: { prod: '#3f65ae', cons: '#f6c344', auto: '#168760', inj: '#7f64c5', steg: '#c3454e' },
      },
      borderRadius: { card: '20px', field: '14px', pill: '14px', chip: '12px', glass: '24px' },
      boxShadow: {
        card: '0 10px 32px rgba(22,42,82,.06)',
        pop: '0 18px 44px rgba(22,42,82,.18)',
        dock: '0 18px 40px rgba(0,0,0,.35)',
        brand: '0 10px 24px rgba(63,101,174,.45)',
      },
      fontFamily: { sans: ['Inter', '"Noto Sans Arabic"', 'system-ui', 'sans-serif'] },
      maxWidth: { phone: '440px', page: '1400px' },
      minHeight: { touch: '44px' },
      minWidth: { touch: '44px' },
      keyframes: { shimmer: { '0%': { opacity: '.55' }, '50%': { opacity: '1' }, '100%': { opacity: '.55' } } },
      animation: { shimmer: 'shimmer 1.4s ease-in-out infinite' },
    },
  },
  plugins: [],
} satisfies Config;

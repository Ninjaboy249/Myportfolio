import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#050505',
        neon: '#72f5ff',
        glow: '#9b5cff',
        lime: '#8aff6c',
      },
      boxShadow: {
        cyber: '0 0 0 1px rgba(114,245,255,0.25), 0 0 40px rgba(114,245,255,0.2)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate3d(0,0,0)' },
          '50%': { transform: 'translate3d(0,-8px,0)' },
        },
        pulseGlow: {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(114,245,255,0.2)' },
          '50%': { boxShadow: '0 0 0 8px rgba(114,245,255,0.02)' },
        },
      },
      animation: {
        float: 'float 3s ease-in-out infinite',
        pulseGlow: 'pulseGlow 2.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;

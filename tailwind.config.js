/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './resources/**/*.blade.php',
    './resources/**/*.jsx',
    './resources/**/*.js',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C9A84C',
          light: '#E2C97E',
          dark: '#8B6F35',
          dim: 'rgba(201,168,76,0.15)',
        },
        ysl: {
          black: '#080808',
          char: '#111111',
          dark: '#1a1a1a',
          mid: '#222222',
          surface: '#181818',
        },
        border: {
          gold: 'rgba(201,168,76,0.12)',
          subtle: 'rgba(255,255,255,0.06)',
        },
        text: {
          DEFAULT: '#d4cfc8',
          muted: '#7a7060',
          faint: '#3a3530',
          light: '#f0ece3',
        },
        status: {
          success: '#4caf87',
          warn: '#e8a44a',
          danger: '#c9524c',
          info: '#4e91c9',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"Montserrat"', 'sans-serif'],
      },
      borderRadius: {
        ysl: '2px',
      },
      animation: {
        'page-in': 'pageIn 0.5s cubic-bezier(.25,.46,.45,.94) forwards',
        'hero-monogram': 'heroMonogram 2s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards',
        'hero-fade-up': 'heroFadeUp 1.2s ease forwards',
        'hero-fade-in': 'heroFadeIn 1.2s ease forwards',
        'hero-bar-in': 'heroBarIn 2s ease forwards',
        'scroll-pulse': 'scrollPulse 2.5s ease-in-out infinite',
        'toast-in': 'toastIn 0.3s ease',
        'float-bottle': 'floatBottle 6s ease-in-out infinite',
        'fade-up': 'fadeUp 0.7s ease',
      },
      keyframes: {
        pageIn: {
          from: { opacity: '0', transform: 'translateY(18px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        heroMonogram: {
          '0%': { opacity: '0', transform: 'scale(0.88)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        heroFadeUp: {
          from: { opacity: '0', transform: 'translateY(22px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        heroFadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        heroBarIn: {
          to: { opacity: '1' },
        },
        scrollPulse: {
          '0%, 100%': { opacity: '0.35', transform: 'scaleY(1)' },
          '50%': { opacity: '1', transform: 'scaleY(1.18)' },
        },
        toastIn: {
          from: { opacity: '0', transform: 'translateX(20px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        floatBottle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(28px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};

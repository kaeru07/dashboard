import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        dashboard: {
          bg: '#0f172a',           // slate-900
          card: '#1e293b',         // slate-800
          cardBorder: '#334155',   // slate-700
          accent: '#3b82f6',       // blue-500
          accentHover: '#2563eb',  // blue-600
          text: '#f1f5f9',         // slate-100
          textMuted: '#94a3b8',    // slate-400
          success: '#22c55e',      // green-500
          danger: '#ef4444',       // red-500
          warning: '#f59e0b',      // amber-500
        },
      },
      fontFamily: {
        sans: ['Inter', 'Hiragino Sans', 'Hiragino Kaku Gothic ProN', 'Noto Sans JP', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
export default config

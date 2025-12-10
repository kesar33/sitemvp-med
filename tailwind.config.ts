// Базовая конфигурация TailwindCSS
// content: указываем файлы, где Tailwind будет искать используемые классы
import type { Config } from 'tailwindcss'

export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Onest', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#0ea5e9', // Синий цвет бренда
          dark: '#0284c7',
        },
        ocean: {
          DEFAULT: '#072038',
          light: '#0f3053',
          dark: '#041426',
        },
        accent: {
          DEFAULT: '#ff8a5c',
          soft: '#ffc7ab',
        },
        mint: '#3dd4c5',
        sky: '#38bdf8',
        surface: '#f5f8fb',
        outline: '#d7e2f0',
        text: {
          primary: '#0b1f33',
          secondary: '#3b4a5c',
          muted: '#5e7085',
        },
      },
      boxShadow: {
        card: '0 18px 45px -20px rgba(15, 48, 83, 0.45)',
        panel: '0 24px 60px -30px rgba(7, 32, 56, 0.5)',
      },
      borderRadius: {
        xl: '1.25rem',
        '2xl': '1.75rem',
      },
      backgroundImage: {
        'hero-wave': 'linear-gradient(135deg, rgba(7,32,56,0.95) 0%, rgba(15,48,83,0.82) 45%, rgba(61,212,197,0.68) 100%)',
        'card-glow': 'radial-gradient(circle at top right, rgba(56,189,248,0.32), rgba(7,32,56,0))',
        'accent-gradient': 'linear-gradient(120deg, rgba(255,138,92,0.9), rgba(61,212,197,0.9))',
      },
    },
  },
  plugins: [],
} satisfies Config

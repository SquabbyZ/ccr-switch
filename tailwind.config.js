/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary - Neon Green
        primary: {
          DEFAULT: '#00FF9F',
          dim: '#00CC7F',
          glow: 'rgba(0, 255, 159, 0.3)',
        },
        // Secondary - Neon Purple
        secondary: {
          DEFAULT: '#BD00FF',
          dim: '#9900CC',
          glow: 'rgba(189, 0, 255, 0.3)',
        },
        // Accent - Electric Blue
        accent: {
          DEFAULT: '#00D4FF',
          glow: 'rgba(0, 212, 255, 0.3)',
        },
        // Backgrounds
        background: {
          base: '#0A0A0F',
          surface: '#12121A',
          elevated: '#1A1A24',
          hover: '#222230',
        },
        // Borders
        border: {
          subtle: '#2A2A3A',
          default: '#3A3A4A',
        },
        // Text
        text: {
          primary: '#E8E8EC',
          secondary: '#9898A8',
          muted: '#5A5A6A',
        },
        // Status
        status: {
          success: '#00FF9F',
          warning: '#FFB800',
          error: '#FF4466',
          info: '#00D4FF',
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      fontSize: {
        'xs': '0.75rem',
        'sm': '0.875rem',
        'base': '1rem',
        'lg': '1.125rem',
        'xl': '1.25rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      spacing: {
        '1': '0.25rem',
        '2': '0.5rem',
        '3': '0.75rem',
        '4': '1rem',
        '5': '1.25rem',
        '6': '1.5rem',
        '8': '2rem',
        '10': '2.5rem',
        '12': '3rem',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      boxShadow: {
        'glow-primary': '0 0 10px rgba(0, 255, 159, 0.5), 0 0 20px rgba(0, 255, 159, 0.3), 0 0 30px rgba(0, 255, 159, 0.1)',
        'glow-secondary': '0 0 10px rgba(189, 0, 255, 0.5), 0 0 20px rgba(189, 0, 255, 0.3)',
        'glow-accent': '0 0 10px rgba(0, 212, 255, 0.5), 0 0 20px rgba(0, 212, 255, 0.3)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'scanline': 'scanline 8s linear infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        'scanline': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
    },
  },
  plugins: [],
}

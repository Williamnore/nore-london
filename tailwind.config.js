/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
      },
      colors: {
        base: '#08080A',
        surface: '#0E0E12',
        'surface-2': '#14141A',
        border: '#1E1E26',
        'border-bright': '#2A2A38',
        accent: '#2D8EFF',
        'accent-mid': '#1A6FD4',
        'accent-dim': '#0F4FA0',
        'accent-glow': 'rgba(45, 142, 255, 0.18)',
        'accent-subtle': 'rgba(45, 142, 255, 0.07)',
        text: '#F0EFFF',
        'text-muted': '#7A7A95',
        'text-dim': '#454560',
      },
      animation: {
        'fade-up': 'fadeUp 0.55s cubic-bezier(0.16,1,0.3,1) forwards',
        'fade-in': 'fadeIn 0.45s ease forwards',
        'pulse-ring': 'pulseRing 2s ease-out infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(28px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.8)', opacity: '0.8' },
          '100%': { transform: 'scale(2)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};

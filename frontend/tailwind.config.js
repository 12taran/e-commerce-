/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'body': ['Inter', 'sans-serif'],
      },
      colors: {
        royal: {
          primary: '#1e40af',
          secondary: '#3b82f6',
          accent: '#f59e0b',
          'accent-light': '#fbbf24',
          purple: '#7c3aed',
          'purple-light': '#a855f7',
        },
        light: {
          primary: '#ffffff',
          secondary: '#f8fafc',
          tertiary: '#f1f5f9',
        },
        text: {
          primary: '#1e293b',
          secondary: '#475569',
          muted: '#64748b',
        }
      },
      boxShadow: {
        'royal': '0 10px 25px -5px rgba(30, 64, 175, 0.1), 0 8px 10px -6px rgba(30, 64, 175, 0.1)',
        'royal-lg': '0 20px 40px -10px rgba(30, 64, 175, 0.15), 0 10px 20px -8px rgba(30, 64, 175, 0.1)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'pulse-royal': 'pulse-royal 2s infinite',
      },
      backgroundImage: {
        'royal-gradient': 'linear-gradient(135deg, #1e40af 0%, #3b82f6 50%, #7c3aed 100%)',
        'royal-gradient-light': 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #cbd5e1 100%)',
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#FF5722',
          50: '#FFF3F0',
          100: '#FFE6E0',
          200: '#FFCCC2',
          300: '#FFB3A3',
          400: '#FF9985',
          500: '#FF5722',
          600: '#E64A19',
          700: '#D84315',
          800: '#BF360C',
          900: '#A6290A',
        },
        background: '#F8F9FA',
        muted: '#6C757D',
        border: '#E9ECEF',
      },
      boxShadow: {
        'light': '0 2px 8px rgba(0, 0, 0, 0.08)',
        'medium': '0 4px 20px rgba(0, 0, 0, 0.12)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#1f304a',
        brand: '#bae526',
        cloud: '#ffffff',
      },
      fontFamily: {
        sans: ['Titillium Web', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px rgba(3, 14, 35, 0.12)',
        glass: '0 20px 60px rgba(0, 20, 55, 0.28)',
      },
      backgroundImage: {
        'hero-glow':
          'radial-gradient(circle at 20% 20%, rgba(186,229,38,0.22), transparent 40%), radial-gradient(circle at 80% 10%, rgba(186,229,38,0.14), transparent 35%), linear-gradient(160deg, #1f304a 0%, #223552 60%, #263c5a 100%)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        pulseSoft: 'pulseSoft 4s ease-in-out infinite',
        gridMove: 'gridMove 18s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: 0.65 },
          '50%': { opacity: 1 },
        },
        gridMove: {
          '0%': { backgroundPosition: '0 0, 0 0' },
          '100%': { backgroundPosition: '120px 120px, 120px 120px' },
        },
      },
    },
  },
  plugins: [],
}


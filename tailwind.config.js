/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0F0F0F',
        'bg-secondary': '#171717',
        card: '#1B1B1B',
        'text-primary': '#F5F5F5',
        'text-secondary': '#B5B5B5',
        border: 'rgba(255,255,255,.08)',
        accent: '#D89B3D',
        'accent-soft': 'rgba(216,155,61,0.12)',
        hover: '#202020',
      },
      fontFamily: {
        display: ['"Satoshi"', '"General Sans"', 'Inter', 'sans-serif'],
        body: ['"General Sans"', 'Inter', 'sans-serif'],
      },
      maxWidth: {
        container: '1280px',
      },
      spacing: {
        section: '160px',
        'section-mobile': '80px',
      },
      borderRadius: {
        card: '20px',
      },
      letterSpacing: {
        tight2: '-0.03em',
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#060709',
        'bg-card': '#0B0C10',
        'bg-cell': '#111318',
        'bg-hover': '#171A22',
        'text-primary': '#F8FAFC',
        'text-secondary': '#94A3B8',
        'text-muted': '#64748B',
        border: 'rgba(255, 255, 255, 0.10)',
        'border-strong': 'rgba(255, 255, 255, 0.22)',
        'border-cyan': 'rgba(0, 240, 255, 0.3)',
        accent: '#FFFFFF',
        'accent-cyan': '#00F0FF',
        'accent-emerald': '#10B981',
        'accent-silver': '#E2E8F0',
        'accent-amber': '#F59E0B',
      },
      fontFamily: {
        wide: ['"Syncopate"', '"Orbitron"', 'sans-serif'],
        syne: ['"Syne"', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', '"General Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Space Grotesk"', 'monospace'],
      },
      maxWidth: {
        container: '1240px',
      },
      borderRadius: {
        slide: '12px',
        cell: '8px',
      },
      letterSpacing: {
        ultra: '0.25em',
        widest2: '0.18em',
      },
    },
  },
  plugins: [],
}

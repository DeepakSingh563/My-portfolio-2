/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#020617',
        'bg-surface': '#090E1C',
        'bg-elevated': '#0F172A',
        'text-primary': '#F8FAFC',
        'text-secondary': '#CBD5E1',
        'text-muted': '#94A3B8',
        border: 'rgba(148, 163, 184, 0.16)',
        accent: '#22C55E',
        'accent-soft': '#4ADE80',
        'accent-sky': '#38BDF8',
      },
      fontFamily: {
        wide: ['"Space Grotesk"', '"Inter"', 'sans-serif'],
        display: ['"Space Grotesk"', '"Inter"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      maxWidth: {
        container: '1240px',
      },
    },
  },
  plugins: [],
}

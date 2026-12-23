/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#11100F',
        'bg-surface': '#171513',
        'bg-elevated': '#1F1C19',
        'text-primary': '#FAFAF9',
        'text-secondary': '#D6D3D1',
        'text-muted': '#A8A29E',
        border: 'rgba(214, 211, 209, 0.14)',
        accent: '#F59E0B',
        'accent-soft': '#FBBF24',
        'accent-secondary': '#A78BFA',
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

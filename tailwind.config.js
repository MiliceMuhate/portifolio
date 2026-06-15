/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        base: {
          0: 'rgb(var(--base-0) / <alpha-value>)',
          1: 'rgb(var(--base-1) / <alpha-value>)',
          2: 'rgb(var(--base-2) / <alpha-value>)',
          3: 'rgb(var(--base-3) / <alpha-value>)',
          4: 'rgb(var(--base-4) / <alpha-value>)',
          5: 'rgb(var(--base-5) / <alpha-value>)',
        },
        border: 'rgb(var(--border) / <alpha-value>)',
        accent: {
          DEFAULT: '#5b5ef8',
          light: '#7577fb',
          dim: '#3f42c9',
        },
        text: {
          1: 'rgb(var(--text-1) / <alpha-value>)',
          2: 'rgb(var(--text-2) / <alpha-value>)',
          3: 'rgb(var(--text-3) / <alpha-value>)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      }
    }
  },
  plugins: []
}

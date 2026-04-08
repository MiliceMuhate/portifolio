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
          0: '#06070d',
          1: '#0d0f1a',
          2: '#121420',
          3: '#1a1d2e',
          4: '#242740',
          5: '#2e3254',
        },
        border: '#2a2d45',
        accent: {
          DEFAULT: '#5b5ef8',
          light: '#7577fb',
          dim: '#3f42c9',
        },
        text: {
          1: '#eeeef0',
          2: '#8b8fa8',
          3: '#555875',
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

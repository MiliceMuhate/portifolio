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
        },
        // Paleta "Delvis" — usada na topbar/folha de explicação do tutor de
        // IA (ver .claude/DESIGN_SYSTEM.md). Acrescento pontual à paleta
        // base-*/accent, não substitui: o resto da app continua nela.
        delvis: {
          teal: '#0d6a7c',
          ink: '#09414e',
          'teal-mid': '#2d92a4',
          cyan: '#1898bf',
          'cyan-400': '#36b3d6',
          aqua: '#7cc6d4',
          surface: '#f2fbfc',
          tint: '#e4ffff',
          line: '#cfe6ea',
          mute: '#5d7b82',
        },
      },
      fontFamily: {
        sans: ['Quicksand', 'system-ui', 'sans-serif'],
        display: ['Oswald', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      }
    }
  },
  plugins: []
}

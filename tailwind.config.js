/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fredoka"', 'Nunito', 'sans-serif'],
        body: ['Nunito', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        wonder: '#c084fc',
        story: '#fb923c',
        simulate: '#38bdf8',
        play: '#4ade80',
        reflect: '#818cf8',
        gold: '#facc15',
      }
    },
  },
  plugins: [],
}

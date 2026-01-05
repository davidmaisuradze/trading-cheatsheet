/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0b0f17',
        card: '#101827',
        muted: '#92a2bd',
        line: '#22304a',
        good: '#31d158',
        bad: '#ff453a',
        warn: '#ffd60a',
        info: '#64d2ff',
        price: '#3b82f6',
      },
      fontFamily: {
        sans: ['ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'Apple Color Emoji', 'Segoe UI Emoji'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'Liberation Mono', 'Courier New', 'monospace'],
      },
      borderRadius: {
        'card': '16px',
      },
      boxShadow: {
        'card': '0 10px 30px rgba(0,0,0,.35)',
      },
    },
  },
  plugins: [],
}

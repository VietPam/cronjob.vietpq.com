/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        app: {
          bg: '#0f1115',
          sidebar: '#16181d',
          card: '#1e2128',
          input: '#090a0c',
          border: '#2b303b',
          primary: '#2563eb',
          textMain: '#e2e8f0',
          textMuted: '#94a3b8',
        },
      },
    },
  },
  plugins: [],
}

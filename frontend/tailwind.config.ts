import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        nippo: ['Nippo-Regular', 'sans-serif'],
        'nippo-light': ['Nippo-Light', 'sans-serif'],
        'nippo-bold': ['Nippo-Bold', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config

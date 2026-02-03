/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'southgenetics': {
          'primary': '#0EA5E9',
          'secondary': '#06B6D4',
          'dark': '#0284C7',
          'light': '#E0F2FE',
          'deep-blue': '#0C4A6E',
          'cyan': '#06B6D4',
          'cyan-light': '#E0F7FA',
          'pastel-blue': '#81D4FA',
          'pastel-cyan': '#90CAF9',
          'pastel-light': '#B3E5FC',
        },
        'off-white': '#FAFAFA',
        'off-white-dark': '#F5F5F5',
        'dark-blue': '#0F172A',
        'dark-blue-light': '#1E293B',
        'off-black': '#000000',
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(0, 0, 0, 0.04)',
        'medium': '0 4px 12px rgba(0, 0, 0, 0.08)',
      }
    },
  },
  plugins: [],
}


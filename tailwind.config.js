/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,html}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif']
      },
      colors: {
        raceRed: '#ef4444',
        raceOrange: '#f97316',
        carbon: '#0a0a0c'
      }
    }
  },
  plugins: []
};

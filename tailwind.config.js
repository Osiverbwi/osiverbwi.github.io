/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        editorial: {
          bg: '#F8F7F4',
          surface: '#FFFFFF',
          subtle: '#F1EFEA',
          border: '#E4E1DA',
          ink: '#18181B',
          slate: '#52525B',
          muted: '#71717A',
          accent: '#2563EB',
          accentHover: '#1D4ED8',
          accentTint: '#EFF6FF',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        editorial: '1200px',
      },
    },
  },
  plugins: [],
};

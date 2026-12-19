/** Design tokens for SkillRoute (Phase 2). Edit here, then run: npm run build:css */
module.exports = {
  content: ['./templates/**/*.html', './static/js/**/*.js'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#effaf8', 100: '#d5f2ee', 200: '#aee5de', 300: '#7ad2ca',
          400: '#47b8b0', 500: '#2a9d98', 600: '#1f7e7c', 700: '#1d6564',
          800: '#1c5051', 900: '#1b4343',
        },
        accent: { 50: '#fff8eb', 100: '#ffecc6', 400: '#fbb13c', 500: '#f59a11', 600: '#d9770a' },
        ink: { 50: '#f6f7f9', 100: '#eceef2', 200: '#d6dae2', 300: '#b3bac7', 400: '#8791a3', 500: '#667085', 600: '#4b5565', 700: '#3a4250', 800: '#252b36', 900: '#161a22' },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Noto Sans', 'sans-serif'],
      },
      boxShadow: { card: '0 1px 2px rgba(22,26,34,.05), 0 4px 14px rgba(22,26,34,.05)' },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220, 50%, 98%)',
        accent: 'hsl(160, 80%, 45%)',
        danger: 'hsl(0, 70%, 50%)',
        primary: 'hsl(210, 80%, 55%)',
        success: 'hsl(140, 70%, 45%)',
        surface: 'hsl(0, 0%, 100%)',
        warning: 'hsl(40, 90%, 50%)',
        'text-primary': 'hsl(220, 45%, 15%)',
        'text-secondary': 'hsl(220, 25%, 45%)',
        dark: {
          bg: 'hsl(220, 20%, 8%)',
          surface: 'hsl(220, 18%, 12%)',
          card: 'hsl(220, 16%, 16%)',
          'text-primary': 'hsl(220, 15%, 90%)',
          'text-secondary': 'hsl(220, 10%, 70%)',
        }
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(0, 0%, 0%, 0.12)',
        'modal': '0 20px 40px hsla(0, 0%, 0%, 0.16)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      }
    },
  },
  plugins: [],
  darkMode: 'class',
}
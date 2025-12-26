/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // 温暖的学术配色，避免AI味的蓝紫渐变
        paper: {
          50: '#faf9f7',
          100: '#f5f3ef',
          200: '#e8e4dc',
          300: '#d4cec2',
          400: '#b8b0a0',
          500: '#9c9283',
          600: '#7d7468',
          700: '#5e5750',
          800: '#3f3b38',
          900: '#1f1d1c',
        },
        ink: {
          50: '#f7f7f7',
          100: '#e3e3e3',
          200: '#c8c8c8',
          300: '#a4a4a4',
          400: '#818181',
          500: '#666666',
          600: '#515151',
          700: '#434343',
          800: '#383838',
          900: '#1a1a1a',
        },
        accent: {
          warm: '#c9a87c',
          copper: '#b87333',
          sage: '#87a878',
          slate: '#708090',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Consolas', 'monospace'],
        serif: ['Crimson Pro', 'Georgia', 'serif'],
      },
      borderRadius: {
        'subtle': '4px',
      },
      boxShadow: {
        'paper': '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)',
        'paper-hover': '0 4px 6px rgba(0,0,0,0.07), 0 2px 4px rgba(0,0,0,0.05)',
      }
    },
  },
  plugins: [],
}

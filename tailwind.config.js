/** System green (#92ba61) — replaces Tailwind's emerald/green everywhere they are used. */
const systemGreen = {
  50: '#f5f9ef',
  100: '#e8f1dc',
  200: '#d3e5bc',
  300: '#b8d493',
  400: '#a3c776',
  500: '#92ba61',
  600: '#76a045',
  700: '#5c7e35',
  800: '#4a642d',
  900: '#3e5328',
  950: '#202d13',
}

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#1c7dad',
          50: '#eff8fc',
          100: '#d8eef7',
          200: '#b4dcee',
          300: '#82c3e1',
          400: '#4aa3cd',
          500: '#1c7dad',
          600: '#186c96',
          700: '#16587a',
          800: '#164a65',
          900: '#153e55',
        },
        emerald: systemGreen,
        green: systemGreen,
        ink: {
          DEFAULT: '#0f2b3a',
          muted: '#6b8794',
          faint: '#9aacb6',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
}

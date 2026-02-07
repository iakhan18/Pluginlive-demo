/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'var(--color-primary)', 
          50: 'color-mix(in srgb, var(--color-primary), white 90%)',
          100: 'color-mix(in srgb, var(--color-primary), white 80%)',
          200: 'color-mix(in srgb, var(--color-primary), white 60%)',
          300: 'color-mix(in srgb, var(--color-primary), white 40%)',
          400: 'color-mix(in srgb, var(--color-primary), white 20%)',
          500: 'var(--color-primary)',
          600: 'var(--color-primary)', 
          700: 'color-mix(in srgb, var(--color-primary), black 10%)',
          800: 'color-mix(in srgb, var(--color-primary), black 20%)',
          900: 'color-mix(in srgb, var(--color-primary), black 30%)',
        },
        // Override Indigo to use Primary Variable
        indigo: {
          50: 'color-mix(in srgb, var(--color-primary), white 95%)',
          100: 'color-mix(in srgb, var(--color-primary), white 90%)',
          200: 'color-mix(in srgb, var(--color-primary), white 80%)',
          300: 'color-mix(in srgb, var(--color-primary), white 70%)',
          400: 'color-mix(in srgb, var(--color-primary), white 50%)',
          500: 'color-mix(in srgb, var(--color-primary), white 20%)',
          600: 'var(--color-primary)', 
          700: 'color-mix(in srgb, var(--color-primary), black 10%)',
          800: 'color-mix(in srgb, var(--color-primary), black 20%)',
          900: 'color-mix(in srgb, var(--color-primary), black 30%)',
        },
        // Override Emerald to use Secondary Variable
        secondary: 'var(--color-secondary)',
        emerald: {
          50: 'color-mix(in srgb, var(--color-secondary), white 95%)',
          100: 'color-mix(in srgb, var(--color-secondary), white 90%)',
          200: 'color-mix(in srgb, var(--color-secondary), white 80%)',
          300: 'color-mix(in srgb, var(--color-secondary), white 70%)',
          400: 'color-mix(in srgb, var(--color-secondary), white 50%)',
          500: 'var(--color-secondary)',
          600: 'color-mix(in srgb, var(--color-secondary), black 10%)',
          700: 'color-mix(in srgb, var(--color-secondary), black 20%)',
        },
        brand: {
          50: '#ECF7FF',
          100: '#D4ECFF',
          200: '#B2E0FF',
          300: '#7DCDFF',
          400: '#40B0FF',
          500: '#158AFF',
          600: '#0066FF',
          700: '#004EFE',
          800: '#003FCD',
          900: '#083CA5',
          950: '#0A2461',
        }
      }
    },
  },
  plugins: [],
}

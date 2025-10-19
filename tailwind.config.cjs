module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1rem',
        lg: '2rem',
        xl: '4rem'
      }
    },
    extend: {
      colors: {
        brand: {
          50:  '#f6f7ff',
          100: '#efeaff',
          200: '#dfd5ff',
          500: '#5B3CFF', // example primary — replace with exact Figma color
        },
        ui: {
          900: '#0f1724',
          800: '#111827',
          700: '#374151',
          100: '#f3f4f6'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      boxShadow: {
        'soft-lg': '0 10px 30px rgba(15, 23, 36, 0.08)',
      },
      borderRadius: {
        'xl-2': '18px'
      }
    }
  },
  plugins: [],
}

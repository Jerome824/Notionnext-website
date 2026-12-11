const BLOG = require('./blog.config')
const { fontFamilies } = require('./lib/utils/font')

module.exports = {
  content: [
    './pages/**/*.js',
    './components/**/*.js',
    './layouts/**/*.js',
    './themes/**/*.js'
  ],
  darkMode: BLOG.APPEARANCE === 'class' ? 'media' : 'class', // or 'media' or 'class'
  theme: {
    fontFamily: fontFamilies,
    screens: {
      sm: '540px',
      // => @media (min-width: 576px) { ... }
      md: '720px',
      // => @media (min-width: 768px) { ... }
      lg: '960px',
      // => @media (min-width: 992px) { ... }
      xl: '1140px',
      // => @media (min-width: 1200px) { ... }
      '2xl': '1536px'
    },
    container: {
      center: true,
      padding: '16px'
    },
    extend: {
      colors: {
        day: {
          DEFAULT: BLOG.BACKGROUND_LIGHT || '#FAF7F2'
        },
        night: {
          DEFAULT: BLOG.BACKGROUND_DARK || '#0E0D12'
        },
        hexo: {
          'background-gray': '#f5f5f5',
          'black-gray': '#101414',
          'light-gray': '#e5e5e5'
        },
        brand: {
          purple: '#461D6E',
          'purple-deep': '#2A1042',
          'purple-hover': '#351454',
          'purple-soft': '#F4EFF9',
          gold: '#FDB927',
          'gold-deep': '#B45309',
          evergreen: '#264639',
          indigo: '#274D6E',
          canvas: '#FAF7F2',
          surface: '#FFFFFF',
          'surface-alt': '#F3EFE6',
          footer: '#F5F2EB',
          ink: '#1B1917',
          'ink-soft': '#635F56',
          'ink-muted': '#726C62',
          line: '#E6E1D5',
          'dark-canvas': '#0E0D12',
          'dark-surface': '#16141C',
          'dark-line': '#2A2633',
          'dark-ink': '#E7E5E4',
          'dark-ink-soft': '#A8A29E'
        },
        // black: '#212b36',
        'dark-700': '#090e34b3',
        dark: {
          DEFAULT: '#111928',
          2: '#1F2A37',
          3: '#374151',
          4: '#4B5563',
          5: '#6B7280',
          6: '#9CA3AF',
          7: '#D1D5DB',
          8: '#E5E7EB'
        },
        primary: '#461D6E',
        'blue-dark': '#2A1042',
        secondary: '#FDB927',
        'body-color': '#635F56',
        'body-secondary': '#726C62',
        warning: '#B45309',
        stroke: '#E6E1D5',
        'gray-1': '#FAF7F2',
        'gray-2': '#F3EFE6',
        'gray-7': '#C8C2B7'
      },
      maxWidth: {
        side: '14rem',
        '9/10': '90%',
        'screen-3xl': '1440px',
        'screen-4xl': '1560px'
      },
      boxShadow: {
        input: '0px 7px 20px rgba(0, 0, 0, 0.03)',
        form: '0px 1px 55px -11px rgba(0, 0, 0, 0.01)',
        pricing: '0px 0px 40px 0px rgba(0, 0, 0, 0.08)',
        'switch-1': '0px 0px 5px rgba(0, 0, 0, 0.15)',
        testimonial: '0px 10px 20px 0px rgba(92, 115, 160, 0.07)',
        'testimonial-btn': '0px 8px 15px 0px rgba(72, 72, 138, 0.08)',
        1: '0px 1px 3px 0px rgba(166, 175, 195, 0.40)',
        2: '0px 5px 12px 0px rgba(0, 0, 0, 0.10)'
      }
    }
  },
  variants: {
    extend: {}
  },
  plugins: []
}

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
          'purple-50': '#F7F3FC',
          'purple-100': '#EDE5F8',
          'purple-200': '#DBC9F2',
          'purple-300': '#C49BF2',
          'purple-400': '#A26BE2',
          'purple-500': '#7E41C7',
          'purple-600': '#632D9B',
          'purple-700': '#461D6E',
          'purple-800': '#351454',
          'purple-900': '#2A1042',
          'purple-950': '#180729',
          'purple-deep': '#2A1042',
          'purple-hover': '#351454',
          'purple-soft': '#F7F3FC',
          gold: '#FDB927',
          'gold-deep': '#B45309',
          'dark-gold': '#EAB949',
          'dark-purple': '#C49BF2',
          'dark-purple-border': '#632D9B',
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
        input: '0px 7px 20px rgba(27, 25, 23, 0.04)',
        form: '0px 1px 55px -11px rgba(27, 25, 23, 0.03)',
        pricing: '0px 0px 40px 0px rgba(27, 25, 23, 0.07)',
        'switch-1': '0px 0px 5px rgba(27, 25, 23, 0.14)',
        testimonial: '0px 10px 20px 0px rgba(42, 16, 66, 0.07)',
        'testimonial-btn': '0px 8px 15px 0px rgba(42, 16, 66, 0.08)',
        'brand-sm': '0 4px 12px rgba(27, 25, 23, 0.06), 0 1px 3px rgba(42, 16, 66, 0.04)',
        'brand-md': '0 10px 26px rgba(27, 25, 23, 0.08), 0 2px 6px rgba(42, 16, 66, 0.05)',
        'brand-lg': '0 18px 42px rgba(27, 25, 23, 0.11), 0 4px 12px rgba(42, 16, 66, 0.06)',
        1: '0px 1px 3px 0px rgba(27, 25, 23, 0.10)',
        2: '0px 5px 12px 0px rgba(27, 25, 23, 0.09)'
      }
    }
  },
  variants: {
    extend: {}
  },
  plugins: []
}

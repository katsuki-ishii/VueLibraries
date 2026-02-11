import { definePreset } from '@primevue/themes'
import Aura from '@primevue/themes/aura'

const Fluent = definePreset(Aura, {
  primitive: {
    borderRadius: {
      none: '0',
      xs: '2px',
      sm: '4px',
      md: '4px',
      lg: '8px',
      xl: '8px'
    }
  },
  semantic: {
    primary: {
      50: '#F5F3FF',
      100: '#EDE9FE',
      200: '#DDD6FE',
      300: '#C4B5FD',
      400: '#A78BFA',
      500: '#8B5CF6',
      600: '#7C3AED',
      700: '#6D28D9',
      800: '#5B21B6',
      900: '#4C1D95',
      950: '#2E1065'
    },
    colorScheme: {
      light: {
        primary: {
          color: '#7C3AED',
          inverseColor: '#FFFFFF',
          hoverColor: '#6D28D9',
          activeColor: '#5B21B6'
        },
        surface: {
          0: '#FFFFFF',
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#E8E8E8',
          300: '#D6D6D6',
          400: '#B8B8B8',
          500: '#9E9E9E',
          600: '#757575',
          700: '#616161',
          800: '#424242',
          900: '#212121',
          950: '#121212'
        },
        highlight: {
          background: '#F5F3FF',
          focusBackground: '#EDE9FE',
          color: '#7C3AED',
          focusColor: '#5B21B6'
        }
      },
      dark: {
        primary: {
          color: '#A78BFA',
          inverseColor: '#2E1065',
          hoverColor: '#C4B5FD',
          activeColor: '#8B5CF6'
        },
        surface: {
          0: '#292929',
          50: '#252525',
          100: '#1F1F1F',
          200: '#1A1A1A',
          300: '#3D3D3D',
          400: '#525252',
          500: '#6B6B6B',
          600: '#858585',
          700: '#A0A0A0',
          800: '#BDBDBD',
          900: '#E0E0E0',
          950: '#F5F5F5'
        },
        highlight: {
          background: 'rgba(167, 139, 250, 0.16)',
          focusBackground: 'rgba(167, 139, 250, 0.24)',
          color: 'rgba(255,255,255,.87)',
          focusColor: 'rgba(255,255,255,.87)'
        }
      }
    }
  }
})

export default Fluent

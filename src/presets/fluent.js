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
      50: '#EBF3FC',
      100: '#CFE4FA',
      200: '#B4D6FA',
      300: '#96C6FA',
      400: '#77B7F7',
      500: '#479EF5',
      600: '#2886DE',
      700: '#0F6CBD',
      800: '#115EA3',
      900: '#0E4775',
      950: '#0A2E4A'
    },
    colorScheme: {
      light: {
        primary: {
          color: '#0F6CBD',
          inverseColor: '#FFFFFF',
          hoverColor: '#115EA3',
          activeColor: '#0E4775'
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
          background: '#EBF3FC',
          focusBackground: '#CFE4FA',
          color: '#0F6CBD',
          focusColor: '#0E4775'
        }
      },
      dark: {
        primary: {
          color: '#479EF5',
          inverseColor: '#0A2E4A',
          hoverColor: '#62ABF5',
          activeColor: '#2886DE'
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
          background: 'rgba(71, 158, 245, 0.16)',
          focusBackground: 'rgba(71, 158, 245, 0.24)',
          color: 'rgba(255,255,255,.87)',
          focusColor: 'rgba(255,255,255,.87)'
        }
      }
    }
  }
})

export default Fluent

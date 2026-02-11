import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

export default createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'customTheme',
    themes: {
      customTheme: {
        dark: false,
        colors: {
          primary: '#4F46E5',
          secondary: '#06B6D4',
          accent: '#818CF8',
          background: '#F1F5F9',
          surface: '#FFFFFF',
          error: '#EF4444',
          success: '#10B981',
          warning: '#F59E0B',
          info: '#06B6D4',
          'on-primary': '#FFFFFF',
          'on-secondary': '#FFFFFF',
          sidebar: '#1E1B4B',
        },
      },
      darkTheme: {
        dark: true,
        colors: {
          primary: '#818CF8',
          secondary: '#22D3EE',
          accent: '#A5B4FC',
          background: '#0F172A',
          surface: '#1E293B',
          error: '#F87171',
          success: '#34D399',
          warning: '#FBBF24',
          info: '#22D3EE',
          'on-primary': '#FFFFFF',
          'on-secondary': '#FFFFFF',
          'on-background': '#E2E8F0',
          'on-surface': '#E2E8F0',
          sidebar: '#0F172A',
        },
      },
    },
  },
  defaults: {
    VCard: {
      elevation: 0,
      rounded: 'lg',
      border: true,
    },
    VBtn: {
      rounded: 'lg',
    },
    VTextField: {
      variant: 'outlined',
      density: 'comfortable',
      rounded: 'lg',
    },
    VTextarea: {
      variant: 'outlined',
      density: 'comfortable',
      rounded: 'lg',
    },
    VSelect: {
      variant: 'outlined',
      density: 'comfortable',
      rounded: 'lg',
    },
    VChip: {
      rounded: 'xl',
    },
    VDialog: {
      maxWidth: 560,
    },
    VDataTable: {
      hover: true,
    },
  },
})

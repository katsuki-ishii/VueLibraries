import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

export default createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'fluentLight',
    themes: {
      fluentLight: {
        dark: false,
        colors: {
          primary: '#0F6CBD',
          secondary: '#115EA3',
          accent: '#479EF5',
          background: '#FAFAFA',
          surface: '#FFFFFF',
          error: '#BC2F32',
          success: '#0E7A0D',
          warning: '#F7630C',
          info: '#479EF5',
          'on-primary': '#FFFFFF',
          'on-secondary': '#FFFFFF',
          sidebar: '#0A2E4A',
        },
      },
      darkTheme: {
        dark: true,
        colors: {
          primary: '#479EF5',
          secondary: '#2886DE',
          accent: '#62ABF5',
          background: '#1F1F1F',
          surface: '#292929',
          error: '#DC626D',
          success: '#54B054',
          warning: '#F7630C',
          info: '#479EF5',
          'on-primary': '#FFFFFF',
          'on-secondary': '#FFFFFF',
          'on-background': '#E0E0E0',
          'on-surface': '#E0E0E0',
          sidebar: '#0C3B5E',
        },
      },
    },
  },
  defaults: {
    VCard: {
      elevation: 2,
      rounded: 'sm',
      border: false,
    },
    VBtn: {
      rounded: 'sm',
    },
    VTextField: {
      variant: 'underlined',
      density: 'comfortable',
      rounded: 0,
    },
    VTextarea: {
      variant: 'underlined',
      density: 'comfortable',
      rounded: 0,
    },
    VSelect: {
      variant: 'underlined',
      density: 'comfortable',
      rounded: 0,
    },
    VAutocomplete: {
      variant: 'underlined',
      density: 'comfortable',
      rounded: 0,
    },
    VChip: {
      rounded: 'sm',
    },
    VDialog: {
      maxWidth: 560,
    },
    VDataTable: {
      hover: true,
    },
    VListItem: {
      rounded: 'sm',
    },
  },
})

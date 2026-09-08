import { createVuetify } from 'vuetify'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(createVuetify({
    theme: {
      defaultTheme: 'hotlap',
      themes: {
        hotlap: {
          dark: true,
          colors: {
            primary: '#f67e00',
            secondary: '#1fcbb1',
            accent: '#424242',
            info: '#26a69a',
            warning: '#ffc107',
            error: '#dd2c00',
            success: '#00e676'
          }
        }
      }
    }
  }))
})

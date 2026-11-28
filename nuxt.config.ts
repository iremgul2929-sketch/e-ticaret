export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ['@nuxt/ui', '@nuxtjs/color-mode', '@pinia/nuxt'],
  colorMode: {
    preference: 'light'
  },
  css: ['~/assets/css/main.css']
})
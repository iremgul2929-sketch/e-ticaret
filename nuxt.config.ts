export default defineNuxtConfig({
  devtools: { enabled: true },
  // GitHub Pages statik barındırma yaptığı için site tarayıcıda çalışan tek sayfa uygulaması (SPA) olarak üretilir.
  // Yayın adresi (/e-ticaret/) deploy sırasında NUXT_APP_BASE_URL ile verilir; yerelde site / adresinde çalışır.
  ssr: false,
  modules: ['@nuxt/eslint', '@nuxt/ui', '@nuxtjs/color-mode', '@pinia/nuxt'],
  colorMode: {
    preference: 'light'
  },
  css: ['~/assets/css/main.css']
})

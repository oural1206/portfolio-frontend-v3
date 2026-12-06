/* ============================================================================
   CONFIGURATION NUXT
   Configure le portfolio et les fichiers générés par Nuxt.
   ========================================================================== */

import process from 'node:process'

// Expose la date de mise a jour pour l'affichage global du site. (pour le footer)
const lastUpdatedAt = process.env.LAST_UPDATED_AT

export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  pages: true,
  devtools: { enabled: true },

  // ===================== FICHIERS GÉNÉRÉS ===================== //

  // Le build peut nettoyer son dossier pendant que le serveur de dev utilise .nuxt.
  $production: {
    buildDir: '.nuxt-build',
  },
  ignore: ['.nuxt-build'],
  runtimeConfig: {
    public: {
      lastUpdatedAt,
      cyberCvSource: '', // Surcharge facultative via NUXT_PUBLIC_CYBER_CV_SOURCE.
      umami: {
        websiteId: '',
        scriptUrl: '',
        domains: '',
      },
    },
  },
  // Le lecteur utilise les composants web natifs de Video.js.
  vue: {
    compilerOptions: {
      isCustomElement: tag => ['media-i18n', 'video-player', 'video-skin', 'hlsjs-video'].includes(tag),
    },
  },
  modules: ['@nuxt/eslint', '@nuxt/fonts', '@nuxt/content', '@nuxt/image'],
  eslint: {
    config: {
      standalone: false,
    },
  },
  css: [
    '~/assets/style/reset.sass',
    '~/assets/style/default-style.sass',
  ],
  fonts: {
    provider: 'google',
  },
})

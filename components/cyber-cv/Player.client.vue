<script setup lang="ts">
/* ============================================================================
   LECTEUR CYBER CV
   Utilise Video.js pour lire le flux HLS et sélectionner la qualité.
   ========================================================================== */

import '@videojs/html/i18n'
import '@videojs/html/i18n/locales/fr/register'
import '@videojs/html/media/hlsjs-video'
import '@videojs/html/video/player'
import '@videojs/html/video/skin'

const props = defineProps<{ source: string, poster: string }>()

// Le débit continue de piloter le mode Auto, même dans le lecteur intégré.
const playbackSource = computed(() => ({
  src: props.source,
  capRenditionToPlayerSize: false,
}))
</script>

<template>
  <media-i18n lang="fr">
    <video-player>
      <video-skin>
        <hlsjs-video
          :source.prop="playbackSource"
          :poster="poster"
          aria-label="Cyber CV de Jules JARDRI"
          playsinline
          preload="none"
        />
      </video-skin>
    </video-player>
  </media-i18n>
</template>

<style lang="sass" scoped>
@use "~/assets/style/variables" as *

// ===================== COULEURS DU LECTEUR ===================== //

media-i18n, video-skin
  display: block

video-skin
  --media-accent-color: #{$color-highlight}
  --media-accent-text-color: #{$color-dark}
  aspect-ratio: 16 / 9
  background: $color-dark
  border-radius: 0.8rem
  overflow: hidden
</style>

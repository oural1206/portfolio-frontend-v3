<script setup lang="ts">
/* ============================================================================
   CARTE CYBER CV
   Invite à découvrir le CV vidéo après les premiers instants de défilement.
   ========================================================================== */

// ===================== AFFICHAGE ET FERMETURE ===================== //

const scrollThreshold = 120 // Distance de défilement avant d'afficher la carte, en pixels.
const storageKey = 'portfolio-cyber-cv-dismissed' // Mémorise la fermeture dans l'onglet.
const dismissed = useState(storageKey, () => false)
const visible = ref(false)

function showAfterScroll() {
  if (window.scrollY < scrollThreshold)
    return

  visible.value = true
  window.removeEventListener('scroll', showAfterScroll)
}

function dismiss() {
  visible.value = false
  dismissed.value = true

  try {
    sessionStorage.setItem(storageKey, 'true')
  }
  catch {
    // La fermeture reste mémorisée pendant la navigation Nuxt.
  }
}

onMounted(() => {
  try {
    dismissed.value ||= sessionStorage.getItem(storageKey) === 'true'
  }
  catch {
    // La carte fonctionne aussi lorsque le stockage est bloqué.
  }

  if (dismissed.value)
    return

  window.addEventListener('scroll', showAfterScroll, { passive: true })
  showAfterScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', showAfterScroll)
})
</script>

<template>
  <aside v-if="visible" class="cyber-cv-card" aria-labelledby="cyber-cv-card-title">
    <NuxtLink to="/CyberCV" class="preview-link unstyled" aria-labelledby="cyber-cv-card-action">
      <NuxtImg class="preview-image" src="/media/cybercv/poster.jpg" width="640" height="360" alt="" />
      <div class="card-body">
        <h2 id="cyber-cv-card-title">
          Mon CV vidéo
        </h2>
        <p>Je te présente mon parcours en vidéo.</p>
        <span id="cyber-cv-card-action" class="play-action">
          <span class="play-icon" aria-hidden="true">▶︎</span>
          Voir le CV vidéo
        </span>
      </div>
    </NuxtLink>
    <button type="button" class="close-button" aria-label="Fermer la carte du CV vidéo" @click="dismiss">
      <NuxtImg src="/assets/icons/cross.svg" width="12" height="12" alt="" />
    </button>
  </aside>
</template>

<style scoped lang="sass">
@use "/assets/style/_variables" as *

// ===================== CARTE ET ACTIONS ===================== //

.cyber-cv-card
  @include surface-dark
  position: fixed
  z-index: 9
  inset: auto max(1.5rem, env(safe-area-inset-right)) max(1.5rem, env(safe-area-inset-bottom)) auto
  width: min(20rem, calc(100% - 3rem))
  border-radius: 1rem
  background: $color-dark
  color: $color-white

.preview-link
  display: block
  overflow: hidden
  border-radius: inherit

.preview-image
  display: block
  width: 100%
  height: 9rem
  object-fit: cover
  object-position: center 40%
  background-color: $color-primary

.card-body
  padding: 1rem
  background: linear-gradient(135deg, $color-primary, $color-dark)

  h2
    font-size: 1.25rem
    font-weight: 800
    margin-bottom: 0.3rem

  p
    color: $color-secondary
    font-size: 0.9rem
    line-height: 1.4

.play-action
  display: inline-flex
  align-items: center
  gap: 0.5rem
  min-height: 2.75rem
  margin-top: 0.7rem
  padding: 0.45rem 0.85rem
  border-radius: 999px
  background: $color-highlight
  color: $color-text-on-highlight
  font-weight: 800
  font-size: 0.9rem
  transition: background-color 0.2s ease

.play-icon
  font-size: 0.75em

.preview-link:hover .play-action, .preview-link:focus-visible .play-action
  background: $color-white

.close-button
  position: absolute
  top: 0.4rem
  right: 0.4rem
  display: grid
  place-items: center
  width: 2.75rem
  height: 2.75rem
  padding: 0
  border: 0
  border-radius: 50%
  background: transparent
  cursor: pointer
  transition: none

  img
    display: block
    filter: brightness(0) invert(1)

  &:hover
    box-shadow: none

  &:active
    transform: none

.preview-link:focus-visible, .close-button:focus-visible
  outline: 2px solid $color-white
  outline-offset: 3px

// ===================== APERÇU COMPACT SUR MOBILE ===================== //

@media (max-width: $s)
  .cyber-cv-card
    inset: auto max(0.75rem, env(safe-area-inset-right)) max(0.75rem, env(safe-area-inset-bottom)) max(0.75rem, env(safe-area-inset-left))
    width: auto

  .preview-link
    display: grid
    grid-template-columns: minmax(4rem, 24%) 1fr

  .preview-image
    height: 100%
    min-height: 0
    object-position: 23% center

  .card-body
    padding: 0.85rem 2.95rem 0.85rem 0.85rem

  .close-button
    top: 0.25rem
    right: 0.25rem
</style>

<script setup lang="ts">
type Decision = 'accepted' | 'refused'

interface Preference {
  decision: Decision
  expiresAt: number
}

const storageKey = 'portfolio-analytics-v1'
const preferenceDuration = 180 * 24 * 60 * 60 * 1000
const { websiteId, scriptUrl, domains } = useRuntimeConfig().public.umami
const available = ref(false)
const preference = ref<Preference | null>(null)
const manualOpen = ref(false)
const trackerStarted = ref(false)
const showPanel = false // computed(() => available.value && (manualOpen.value || !preference.value))

useHead(() => ({
  script: trackerStarted.value
    ? [{
        'key': 'umami',
        'src': scriptUrl,
        'defer': true,
        'data-website-id': websiteId,
        'data-domains': domains,
        'data-exclude-search': 'true',
        'data-exclude-hash': 'true',
        'data-do-not-track': 'true',
        'data-before-send': 'sendPortfolioAnalyticsWithConsent',
      }]
    : [],
}))

function initializePreference() {
  let saved: Preference | null = null
  try {
    saved = JSON.parse(localStorage.getItem(storageKey) || 'null') as Preference | null
  }
  catch {
    // Continue with the choice stored in memory when the browser blocks storage.
    return
  }

  preference.value = saved && (saved.decision === 'accepted' || saved.decision === 'refused')
    && typeof saved.expiresAt === 'number' && saved.expiresAt > Date.now()
    ? saved
    : null

  if (preference.value?.decision === 'accepted')
    trackerStarted.value = true
}

function syncPreference(event: StorageEvent) {
  if (event.key === storageKey || event.key === null)
    initializePreference()
}

function choose(decision: Decision) {
  const updated = { decision, expiresAt: Date.now() + preferenceDuration }
  preference.value = updated
  manualOpen.value = false

  try {
    localStorage.setItem(storageKey, JSON.stringify(updated))
  }
  catch {
    // The preference still applies for this page when storage is unavailable.
  }

  if (decision === 'accepted')
    trackerStarted.value = true
}

onMounted(() => {
  if (import.meta.dev || !websiteId || !scriptUrl.startsWith('https://')
    || !domains.split(',').map(domain => domain.trim()).includes(window.location.hostname)) {
    return
  }

  choose('accepted') // remove this line to disable analytics by default

  Object.assign(window, {
    sendPortfolioAnalyticsWithConsent(_type: string, payload: unknown) {
      const current = preference.value
      return current?.decision === 'accepted' && current.expiresAt > Date.now() ? payload : false
    },
  })

  available.value = true
  initializePreference()
  window.addEventListener('storage', syncPreference)
})

onBeforeUnmount(() => {
  preference.value = null
  window.removeEventListener('storage', syncPreference)
})
</script>

<template>
  <!--  <button
    v-if="available"
    type="button"
    class="preferences-link"
    :aria-expanded="showPanel"
    @click="manualOpen = !manualOpen"
  >
    Préférences de confidentialité
  </button>
  -->

  <section v-if="showPanel" class="preferences-panel" aria-labelledby="analytics-preferences-heading">
    <h2 id="analytics-preferences-heading">
      Statistiques de visite
    </h2>
    <p>On mesure la fréquentation du site avec ton accord.</p>
    <details class="preferences-details">
      <summary>En savoir plus</summary>
      <p>
        Umami Cloud reçoit les pages consultées, l’heure des visites et des informations sur ton appareil
        et ton navigateur. Tu peux changer ton choix via « Préférences de confidentialité » en bas de page.
      </p>
    </details>
    <div class="preferences-actions">
      <button type="button" @click="choose('refused')">
        Refuser
      </button>
      <button type="button" class="preferences-allow" @click="choose('accepted')">
        Autoriser
      </button>
    </div>
  </section>
</template>

<style scoped lang="sass">
@use '/assets/style/_variables' as *

.preferences-link
  border: 0
  background: transparent
  color: inherit
  font: inherit
  text-decoration: underline
  cursor: pointer

.preferences-panel
  position: fixed
  z-index: 1000
  inset: auto 1rem 1rem
  width: min(26rem, calc(100% - 2rem))
  max-height: calc(100dvh - 2rem)
  overflow: auto
  margin-inline: auto
  padding: 1.25rem
  border: 1px solid $color-secondary
  border-radius: 0.75rem
  background: $color-primary
  color: $color-secondary
  text-align: left
  box-shadow: 0 0.5rem 2rem rgb(0 0 0 / 35%)
  h2
    margin: 0 0 0.5rem
    font-size: 1.2rem
  p
    margin: 0
    font-size: 0.95rem

.preferences-details
  margin-top: 0.4rem
  font-size: 0.875rem
  summary
    width: fit-content
    text-decoration: underline
    cursor: pointer
  p
    margin-top: 0.4rem

.preferences-actions
  display: grid
  grid-template-columns: repeat(2, minmax(0, 1fr))
  gap: 0.75rem
  margin-top: 1rem
  button
    padding: 0.5rem 0.8rem
    border: 1px solid currentColor
    border-radius: 0.3rem
    background: transparent
    color: inherit
    font: inherit
    cursor: pointer
  .preferences-allow
    color: $color-highlight
</style>

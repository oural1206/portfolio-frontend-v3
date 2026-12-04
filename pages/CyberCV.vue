<script setup lang="ts">
/* ============================================================================
   CYBER CV
   Présente le lecteur et reprend les crédits du générique.
   ========================================================================== */

import { CyberCvPlayer } from '#components'

// Le manifeste local peut être remplacé par l'adresse d'un hébergement vidéo.
const { app, public: config } = useRuntimeConfig()
const mediaDirectory = `${app.baseURL}media/cybercv` // Dossier des fichiers servis par le portfolio.
const source = config.cyberCvSource || `${mediaDirectory}/master.m3u8`
const poster = `${mediaDirectory}/poster.jpg`

// Les morceaux sont présentés dans leur ordre d'apparition au générique.
const tracks = [
  { title: 'Amberlight', slug: 'amberlight' },
  { title: 'Resolutions', slug: 'resolutions' },
  { title: 'Origami', slug: 'origami' },
  { title: 'A New Year', slug: 'a-new-year' },
  { title: 'Electric Dreams', slug: 'electric-dreams' },
]

useSeoMeta({
  title: 'Cyber CV — Jules JARDRI',
  description: 'Le CV vidéo de Jules JARDRI.',
})
</script>

<template>
  <main class="cyber-cv">
    <h1 class="page-title">
      Cyber CV de Jules JARDRI
    </h1>

    <div class="player-frame">
      <CyberCvPlayer :source="source" :poster="poster" />
    </div>

    <section class="credits" aria-labelledby="cyber-cv-credits">
      <h2 id="cyber-cv-credits">
        Crédits
      </h2>
      <dl>
        <div>
          <dt>Réalisation et montage</dt>
          <dd>Jules JARDRI</dd>
        </div>
        <div>
          <dt>Musiques</dt>
          <dd>
            <p>
              Scott Buckley · <a class="dark-bg" href="https://creativecommons.org/licenses/by/4.0/deed.fr">CC BY 4.0</a>
            </p>
            <ul class="tracks" role="list">
              <li v-for="track in tracks" :key="track.slug">
                <a class="dark-bg" :href="`https://www.scottbuckley.com.au/library/${track.slug}/`">{{ track.title }}</a>
              </li>
            </ul>
          </dd>
        </div>
        <div>
          <dt>Remerciements pour la prise de vue et la figuration</dt>
          <dd>Claire, Adam, Darren et Gwendolyn</dd>
        </div>
      </dl>
    </section>
  </main>
</template>

<style lang="sass" scoped>
@use "~/assets/style/variables" as *

// ===================== MISE EN PAGE ===================== //

.cyber-cv
  width: min(100% - 2rem, 64rem)
  margin-inline: auto
  padding-block: clamp(2rem, 6vw, 5rem)

.page-title
  position: absolute
  width: 1px
  height: 1px
  overflow: hidden
  clip-path: inset(50%)
  white-space: nowrap

.player-frame
  @include surface-dark
  aspect-ratio: 16 / 9
  background: $color-dark
  border-radius: 0.875rem

// ===================== CRÉDITS ===================== //

.credits
  margin-top: clamp(1.5rem, 3.5vw, 2.5rem)
  h2
    color: $color-white
    font-size: clamp(1.375rem, 2.5vw, 1.75rem)
    font-weight: 900
    margin-bottom: 0.75rem
  dl > div
    border-top: 1px solid $border-soft
    padding-block: 0.75rem
  dt
    color: $color-secondary
    font-weight: 700
  dd
    margin: 0.25rem 0 0
  dd, p, ul
    font-size: 0.95rem
    line-height: 1.6

.tracks
  display: flex
  align-items: baseline
  flex-wrap: wrap
  gap: 0.25rem 1rem
  list-style: none
  padding: 0
  margin-top: 0.25rem
</style>

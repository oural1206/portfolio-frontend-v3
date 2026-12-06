<script setup lang="ts">
/* ============================================================================
   CONTACT
   Regroupe les coordonnées, les profils et les deux formats du CV.
   ========================================================================== */

// ===================== COORDONNÉES ET CV ===================== //

interface ContactLink {
  label: string
  value: string
  href: string
  icon: string
  internal?: boolean
}

const links: ContactLink[] = [
  {
    label: 'Email universitaire',
    value: 'jules.jardri@etu.u-bordeaux.fr',
    href: 'mailto:jules.jardri@etu.u-bordeaux.fr',
    icon: 'envelope.svg',
  },
  {
    label: 'Profil LinkedIn',
    value: 'Jules JARDRI',
    href: 'https://www.linkedin.com/in/jules-jardri/',
    icon: 'linkedin.svg',
  },
  {
    label: 'Compte photo / vidéo',
    value: '@julesj.capture',
    href: 'https://www.instagram.com/julesj.capture/',
    icon: 'instagram.svg',
  },
]

const cvLinks: ContactLink[] = [
  {
    label: 'CV en PDF',
    value: 'Voir mon CV',
    href: '/docs/CV%20Jules%20JARDRI.pdf',
    icon: 'paper-clip.svg',
  },
  {
    label: 'CV vidéo',
    value: 'Regarder mon CV vidéo',
    href: '/CyberCV',
    icon: 'clapperboard.svg',
    internal: true,
  },
]

const linkGroups = [
  { class: 'profiles-row', items: links },
  { class: 'cv-row', items: cvLinks },
]
</script>

<template>
  <section id="contact" class="header-display contact-section">
    <div class="section-heading">
      <span>Contact</span>
      <h2>Pour échanger ou suivre mes projets</h2>
      <p>
        Je suis toujours ouvert à de nouvelles opportunités et collaborations sur des projets.
      </p>
    </div>

    <div class="contact-grid">
      <div v-for="group in linkGroups" :key="group.class" class="contact-row" :class="group.class">
        <NuxtLink
          v-for="item in group.items"
          :key="item.label"
          :to="item.href"
          :external="!item.internal"
          :target="item.internal ? undefined : '_blank'"
          :rel="item.internal ? undefined : 'noreferrer'"
          class="contact-card unstyled"
        >
          <NuxtImg class="contact-icon" :src="`/assets/icons/${item.icon}`" width="32" height="32" alt="" />
          <div class="card-text">
            <span class="label">{{ item.label }}</span>
            <span class="value">{{ item.value }}</span>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped lang="sass">
@use "/assets/style/_variables" as *

.contact-section
  background-color: $color-primary
  color: $color-secondary
  width: 100%
  display: grid
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr)
  gap: 4rem
  align-items: start
  @include padding
  .section-heading
    span
      color: $color-highlight
      font-size: 0.875rem
      font-weight: 900
      text-transform: uppercase
    h2
      margin: 1rem 0 1.5rem
      @include section-title-dark
    p
      color: $color-text-on-dark

// ===================== GRILLE DE CONTACT ===================== //

.contact-grid, .contact-row
  display: grid
  gap: 1rem

.profiles-row
  grid-template-columns: repeat(3, minmax(0, 1fr))

.cv-row
  grid-template-columns: repeat(2, minmax(0, 1fr))

.contact-card
  @include surface-dark
  border-radius: 0.75rem
  padding: clamp(0.85rem, 2vw, 1.5rem)
  display: flex
  align-items: center
  gap: 0.85rem
  transition: border-color 0.2s ease, background-color 0.2s ease

  &:hover, &:focus-visible
    border-color: $color-highlight
    background-color: $surface-dark-strong

  .contact-icon
    flex: none
    filter: $filter-highlight

  .card-text
    display: grid
    min-width: 0
    gap: 0.3rem

  .label
    color: $color-text-on-dark
    font-size: 0.875rem
    font-weight: 800

  .value
    color: $color-white
    font-size: 1rem
    font-weight: 900
    overflow-wrap: anywhere

// ===================== DIMENSIONS DU BENTO ===================== //

// Les deux rangées reprennent la hauteur des cartes de la colonne d'origine.
@media (width > $l)
  .contact-card
    min-height: 11rem
    padding: clamp(0.5rem, 2vw - 0.8rem, 1.5rem)
    gap: 0.375rem
    line-height: 1.25
    flex-direction: column
    align-items: flex-start
    justify-content: space-between

// Sur un petit écran de bureau, laisse assez de place à l'adresse universitaire.
@media ($l < width <= $xl)
  .contact-card .contact-icon
    width: 1.75rem
    height: 1.75rem

@media (max-width: $l)
  .contact-section
    grid-template-columns: 1fr
    gap: 2rem

@media (max-width: $s)
  .profiles-row
    grid-template-columns: 1fr

  .cv-row .contact-card
    flex-direction: column
    align-items: flex-start
    gap: 0.5rem
</style>

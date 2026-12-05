<script setup lang="ts">
const { websiteId, scriptUrl, domains } = useRuntimeConfig().public.umami

if (import.meta.prod && websiteId && scriptUrl.startsWith('https://') && domains) {
  useHead({
    script: [{
      'key': 'umami',
      'src': scriptUrl,
      'defer': true,
      'data-website-id': websiteId,
      'data-domains': domains,
      'data-exclude-search': 'true',
      'data-exclude-hash': 'true',
      'data-do-not-track': 'true',
    }],
  })
}
</script>

<template>
  <layout-header />
  <NuxtPage />
  <layout-footer />
</template>

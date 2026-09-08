<template>
  <v-container>
    <h1 class="text-primary text-center">
      Vídeos
    </h1>
    <v-container
      v-for="entry of entries"
      :key="entry.video ?? ''"
      class="mt-5 pa-0"
    >
      <EntryVideo :entry="entry" />
      <v-divider class="border-opacity-100 mt-5 text-primary" />
    </v-container>
  </v-container>
</template>

<script setup lang="ts">
import EntryVideo from '~/components/EntryVideo/EntryVideo.vue'
import type { Edition, Entry, EntryWithEdition } from '~/types/hotlap'

const { data: entries } = await useAsyncData('videos', async (): Promise<EntryWithEdition[]> => {
  const [editions, allEntries] = await Promise.all([
    $fetch<Edition[]>('/results/editions.json'),
    $fetch<Entry[]>('/results/results.json')
  ])

  return allEntries
    .filter(entry => entry.video)
    .map(entry => ({ ...entry, edition: editions[entry.edition - 1]! }))
    .reverse()
})

useHotlapSeo({
  description: 'Lista de vídeos com as voltas rápidas do HotLap.',
  image: 'videos.webp',
  path: '/videos',
  title: 'Vídeos do HotLap'
})
</script>

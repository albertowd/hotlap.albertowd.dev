<template>
  <v-container>
    <h1 class="primary--text text-center">
      Vídeos
    </h1>
    <v-container
      v-for="entry of entries"
      :key="entry.video"
      class="mt-5 pa-0"
    >
      <EntryVideo
        :entry="entry"
      />
      <v-divider class="primary mt-5" />
    </v-container>
  </v-container>
</template>

<script>
import EntryVideo from '~/components/EntryVideo/EntryVideo.vue'

export default {
  name: 'VideosPage',
  fetchOnServer: false,
  components: {
    EntryVideo
  },
  data () {
    return {
      editions: [],
      entries: []
    }
  },
  async fetch () {
    this.editions = await this.$axios.$get('/results/editions.json')
    const allEntries = await this.$axios.$get('/results/results.json')
    const filteredEntries = allEntries.filter(entry => entry.video)
    this.entries = filteredEntries.map((entry) => {
      return {
        ...entry,
        edition: this.editions[entry.edition - 1]
      }
    }).reverse()
  },
  head: {
    meta: [
      // hid is used as unique identifier. Do not use `vmid` for it as it will not work
      {
        content: 'Lista de vídeos com as voltas rápidas do HotLap.',
        hid: 'description',
        name: 'description'
      },
      {
        content: 'Lista de vídeos com as voltas rápidas do HotLap.',
        name: 'og:description'
      },
      {
        content: 'https://hotlap.albertowd.dev/img/meta/videos.webp',
        name: 'og:image'
      },
      {
        content: 'pt_BR',
        name: 'og:locale'
      },
      {
        content: 'Vídeos do HotLap',
        name: 'og:title'
      },
      {
        content: 'website',
        name: 'og:type'
      },
      {
        content: 'https://hotlap.albertowd.dev/videos',
        name: 'og:url'
      }
    ],
    title: 'Vídeos do HotLap'
  }
}
</script>

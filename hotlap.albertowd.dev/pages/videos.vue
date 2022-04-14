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
      description: 'Lista de vídeos com as voltas rápidas do HotLap.',
      editions: [],
      entries: [],
      title: 'Vídeos do HotLap'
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
  head () {
    return {
      meta: [
        // hid is used as unique identifier. Do not use `vmid` for it as it will not work
        {
            content: this.title,
            hid: 'apple-mobile-web-app-title',
            name: 'apple-mobile-web-app-title'
          },
          {
          content: this.description,
          hid: 'description',
          name: 'description'
        },
        {
          content: this.description,
          hid: 'og:description',
          name: 'og:description'
        },
        {
          content: 'https://hotlap.albertowd.dev/img/meta/videos.webp',
          hid: 'og:image',
          name: 'og:image'
        },
        {
          content: 'pt_BR',
          hid: 'og:locale',
          name: 'og:locale'
        },
        {
          content: this.title,
          hid: 'og:title',
          name: 'og:title'
        },
        {
          content: 'https://hotlap.albertowd.dev/videos',
          hid: 'og:url',
          name: 'og:url'
        }
      ],
      title: this.title
    }
  }
}
</script>

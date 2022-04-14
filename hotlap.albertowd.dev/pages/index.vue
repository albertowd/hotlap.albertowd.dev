<template>
  <v-container>
    <h1 class="primary--text text-center">
      Classificação
    </h1>
    <EntryTable />
  </v-container>
</template>

<script>
import EntryTable from '~/components/EntryTable/EntryTable.vue'

export default {
  name: 'IndexPage',
  fetchOnServer: false,
  components: {
    EntryTable
  },
  data () {
    return {
      bestFilter: true,
      description: 'Classificação das voltas rápidas do HotLap.',
      title: 'Classificação do HotLap'
    }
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
          content: 'https://hotlap.albertowd.dev/img/meta/leaderboard.webp',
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
          content: 'https://hotlap.albertowd.dev/',
          hid: 'og:url',
          name: 'og:url'
        }
      ],
      title: this.title
    }
  }
}
</script>

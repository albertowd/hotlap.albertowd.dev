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
      bestFilter: true
    }
  },
  head: {
    meta: [
      // hid is used as unique identifier. Do not use `vmid` for it as it will not work
      {
        content: 'Classificação das voltas rápidas do HotLap.',
        hid: 'description',
        name: 'description'
      },
      {
        content: 'Classificação das voltas rápidas do HotLap.',
        name: 'og:description'
      },
      {
        content: 'https://hotlap.albertowd.dev/img/meta/leaderboard.webp',
        name: 'og:image'
      },
      {
        content: 'pt_BR',
        name: 'og:locale'
      },
      {
        content: 'Classificação do HotLap',
        name: 'og:title'
      },
      {
        content: 'website',
        name: 'og:type'
      },
      {
        content: 'https://hotlap.albertowd.dev/',
        name: 'og:url'
      }
    ],
    title: "Classificação do HotLap"
  }
}
</script>

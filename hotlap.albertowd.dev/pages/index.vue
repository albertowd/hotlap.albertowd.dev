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
  }
}
</script>

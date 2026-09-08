<template>
  <v-container>
    <h1 class="text-primary text-center">
      Classificação
    </h1>
    <EntryTable />
  </v-container>
</template>

<script setup lang="ts">
import EntryTable from '~/components/EntryTable/EntryTable.vue'

useHotlapSeo({
  description: 'Classificação das voltas rápidas do HotLap.',
  image: 'leaderboard.webp',
  path: '/',
  title: 'Classificação do HotLap'
})
</script>

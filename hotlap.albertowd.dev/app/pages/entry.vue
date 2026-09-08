<template>
  <v-container>
    <h1 class="text-primary text-center">
      {{ entry.name }}
    </h1>
    <v-row>
      <v-col
        cols="12"
        md="6"
      >
        <v-img
          aspect-ratio="1.777083333333333"
          class="border"
          max-width="856px"
          :src="img"
          width="100%"
          @error="useFallbackImg"
        />
      </v-col>
      <v-col
        class="text-left"
        cols="12"
        md="6"
      >
        <v-divider class="border-opacity-100 text-secondary" />
        <h2 class="text-secondary">
          Detalhes
        </h2>
        <p>Edições: {{ editions.join('ª, ') }}ª</p>
        <p>Marca: {{ entry.brand || '-' }}</p>
        <p>Modelo: {{ entry.car || '-' }}</p>
        <p>Ano {{ entry.year || '-' }}</p>
        <v-divider class="border-opacity-100 text-secondary" />
        <h2 class="text-secondary">
          Estatísticas
        </h2>
        <p>Melhor: {{ stats.best }}</p>
        <p>Média: {{ stats.avg }}</p>
        <p>Pior: {{ stats.worst }}</p>
      </v-col>
    </v-row>
    <v-container
      v-for="videoEntry of videos"
      :key="videoEntry.video ?? ''"
      class="mt-5 pa-0"
    >
      <v-divider class="border-opacity-100 text-secondary" />
      <EntryVideo :entry="videoEntry" />
    </v-container>
  </v-container>
</template>

<script setup lang="ts">
import EntryVideo from '~/components/EntryVideo/EntryVideo.vue'
import type { Edition, Entry, EntryWithEdition } from '~/types/hotlap'
import { milliToStr, strToMilli } from '~/utils/TimeUtils'

const FALLBACK_IMG = '/img/entries/car.webp'

const route = useRoute()

/** Query values arrive as strings, with absent fields spelled 'null'. */
function fromQuery (value: unknown): string | null {
  const raw = Array.isArray(value) ? value[0] : value
  return raw === undefined || raw === null || raw === 'null' || raw === ''
    ? null
    : String(raw)
}

const entry = computed(() => {
  const year = fromQuery(route.query.year)
  return {
    brand: fromQuery(route.query.brand),
    car: fromQuery(route.query.car),
    name: fromQuery(route.query.name),
    year: year === null ? null : Number.parseInt(year, 10)
  }
})

const img = ref('')
watchEffect(() => {
  const { brand, car, name, year } = entry.value
  img.value = `/img/entries/${name} ${brand} ${car} ${year}.webp`.toLowerCase()
})

/** Vuetify 3 dropped the v-img internals the old width check relied on. */
function useFallbackImg () {
  if (img.value !== FALLBACK_IMG) {
    img.value = FALLBACK_IMG
  }
}

const { data } = await useAsyncData(
  'entry',
  async () => {
    const [editions, results] = await Promise.all([
      $fetch<Edition[]>('/results/editions.json'),
      $fetch<Entry[]>('/results/results.json')
    ])

    const matches = results.filter(result =>
      result.brand === entry.value.brand
      && result.car === entry.value.car
      && result.name === entry.value.name
      && result.year === entry.value.year
    ).reverse()

    const joined: EntryWithEdition[] = matches.map(match => ({
      ...match,
      edition: editions[match.edition - 1]!
    }))
    const times = matches.map(match => strToMilli(match.time ?? '')).sort((a, b) => a - b)

    return {
      editions: matches.map(match => match.edition),
      stats: times.length
        ? {
            avg: milliToStr(times.reduce((acc, time) => acc + time, 0) / times.length),
            best: milliToStr(times[0]!),
            worst: milliToStr(times[times.length - 1]!)
          }
        : { avg: '-', best: '-', worst: '-' },
      videos: joined.filter(match => match.video)
    }
  },
  { watch: [entry] }
)

const editions = computed(() => data.value?.editions ?? [])
const stats = computed(() => data.value?.stats ?? { avg: '-', best: '-', worst: '-' })
const videos = computed(() => data.value?.videos ?? [])

useHotlapSeo({
  description: 'Detalhes do piloto/carro que andou no Hotlap.',
  image: 'entry.webp',
  path: '/entry',
  title: 'Inscrição do HotLap'
})
</script>

<style scoped>
.border {
  border: 3px solid #1fcbb1;
}
</style>

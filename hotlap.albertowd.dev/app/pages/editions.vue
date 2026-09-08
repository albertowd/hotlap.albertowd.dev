<template>
  <v-container>
    <h1 class="text-primary text-center">
      Edições
    </h1>
    <v-container
      v-for="edition in editions"
      :key="edition.edition"
    >
      <v-divider class="border-opacity-100 text-secondary" />
      <v-row
        align="center"
        class="pt-5"
        justify="center"
      >
        <v-col
          cols="12"
          md="6"
        >
          <v-img
            class="border"
            lazy-src="/img/editions/edition.webp"
            :src="edition.img"
            width="100%"
          />
        </v-col>
        <v-col
          cols="12"
          md="6"
        >
          <h2
            :id="String(edition.edition)"
            class="text-secondary"
          >
            {{ edition.edition }}ª Edição
          </h2>
          <h3 class="text-secondary">
            {{ new Date(edition.date).toLocaleDateString() }}
          </h3>
          <DateWeather
            :bugs="edition.bugs"
            :clouds="edition.clouds"
            :light="edition.light"
            :rain="edition.rain"
            :snow="edition.snow"
          />
          <p>Inscrições: {{ edition.entries }}</p>
          <p>Temperatura máxima: {{ edition.tempMax }}ºC</p>
          <p>Temperatura média: {{ edition.tempAvg }}ºC</p>
          <p>Temperatura mínima: {{ edition.tempMin }}ºC</p>
          <p>Tempo máximo: {{ edition.timeMax }}</p>
          <p>Tempo médio: {{ edition.timeAvg }}</p>
          <p>Tempo mínimo: {{ edition.timeMin }}</p>
          <h3>Resultados:</h3>
          <ul>
            <li
              v-for="file in edition.results"
              :key="file"
            >
              <a
                download=""
                :href="`/results/${file}`"
              >
                <v-img
                  alt="File download"
                  class="d-inline-block mr-1"
                  height="24px"
                  :src="`/img/ext/${file.split('.').pop()}.webp`"
                  width="24px"
                />
                {{ file }}
              </a>
            </li>
          </ul>
        </v-col>
      </v-row>
    </v-container>
    <v-divider class="border-opacity-100 text-secondary" />
  </v-container>
</template>

<script setup lang="ts">
import DateWeather from '~/components/DateWeather/DateWeather.vue'
import type { Edition, Entry } from '~/types/hotlap'
import { milliToStr, strToMilli } from '~/utils/TimeUtils'

/** An edition with the per-event statistics derived from its laps. */
interface EditionView extends Edition {
  entries: number
  tempAvg: string
  timeAvg?: string
  timeMax?: string
  timeMin?: string
}

const { data: editions } = await useAsyncData('editions', async (): Promise<EditionView[]> => {
  const [rawEditions, results] = await Promise.all([
    $fetch<Edition[]>('/results/editions.json'),
    $fetch<Entry[]>('/results/results.json')
  ])

  return [...rawEditions].reverse().map((edition) => {
    const times = results
      .filter(entry => entry.edition === edition.edition && entry.time)
      .map(entry => strToMilli(entry.time ?? ''))
    // Slowest first, so [0] is the maximum and the last is the minimum.
    const slowestFirst = [...times].sort((a, b) => b - a)

    return {
      ...edition,
      entries: times.length,
      tempAvg: ((edition.tempMax + edition.tempMin) / 2).toFixed(),
      ...(slowestFirst.length
        ? {
            timeAvg: milliToStr(times.reduce((acc, time) => acc + time, 0) / times.length),
            timeMax: milliToStr(slowestFirst[0]!),
            timeMin: milliToStr(slowestFirst[slowestFirst.length - 1]!)
          }
        : {})
    }
  })
})

useHotlapSeo({
  description: 'Detalhes das edições já realizadas.',
  image: 'editions.webp',
  path: '/editions',
  title: 'Edições do HotLap'
})
</script>

<style scoped>
.border {
  border: 3px solid #1fcbb1;
}
</style>

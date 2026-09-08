<template>
  <v-container>
    <h1 class="primary--text text-center">
      Edições
    </h1>
    <v-container
      v-for="edition in editions"
      :key="edition.edition"
    >
      <v-divider class="secondary" />
      <v-row
        align="center"
        class="pt-5"
        justify="center"
      >
        <v-col class="col-12 col-md-6">
          <v-img
            class="border"
            lazy-src="/img/editions/edition.webp"
            :src="edition.img"
          />
        </v-col>
        <v-col class="col-12 col-md-6">
          <h2 :id="edition.edition" class="secondary--text">
            {{ edition.edition }}ª Edição
          </h2>
          <h3 class="secondary--text">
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
                :href="`/results/${file}`"
                download=""
              >
                <v-img
                  alt="File download"
                  class="d-inline-block mr-1"
                  height="24px"
                  width="24px"
                  :src="`/img/ext/${file.split('.').pop()}.webp`"
                />
                {{ file }}
              </a>
            </li>
          </ul>
        </v-col>
      </v-row>
    </v-container>
    <v-divider class="secondary" />
  </v-container>
</template>

<script>
import DateWeather from '~/components/DateWeather/DateWeather.vue'
import { milliToStr, strToMilli } from '~/tools/TimeUtils'

export default {
  name: 'EditionsPage',
  fetchOnServer: false,
  components: {
    DateWeather
  },
  data () {
    return {
      description: 'Detalhes das edições já realizadas.',
      editions: [],
      title: 'Edições do HotLap'
    }
  },
  async fetch () {
    const rawEditions = (await this.$axios.$get('/results/editions.json')).reverse()
    const results = await this.$axios.$get('/results/results.json')
    for (const edition of rawEditions) {
      const editionEntries = results
        .filter(entry => edition.edition === entry.edition && entry.time)
        .map((entry) => {
          entry.time = strToMilli(entry.time)
          return entry
        })
      const sortedEntries = [...editionEntries].sort((a, b) => b.time - a.time)
      edition.entries = editionEntries.length
      edition.tempAvg = ((edition.tempMax + edition.tempMin) / 2).toFixed()
      if (sortedEntries.length) {
        edition.timeAvg = milliToStr(editionEntries.reduce((acc, entry) => acc + entry.time, 0) / editionEntries.length)
        edition.timeMax = milliToStr(sortedEntries[0].time)
        edition.timeMin = milliToStr(sortedEntries.pop().time)
      }
    }
    this.editions = rawEditions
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
          content: 'https://hotlap.albertowd.dev/img/meta/editions.webp',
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
          content: 'https://hotlap.albertowd.dev/editions',
          hid: 'og:url',
          name: 'og:url'
        }
      ],
      title: this.title
    }
  }
}
</script>

<style scoped>
.border {
  border: 3px solid #1fcbb1;
}
</style>

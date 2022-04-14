<template>
  <v-container>
    <h1 class="primary--text text-center">
      {{ entry.name }}
    </h1>
    <v-row>
      <v-col class="col-12 col-md-6">
        <v-img
          ref="img"
          aspect-ratio="1.777083333333333"
          class="border"
          contain
          max-width="856px"
          :src="img"
          @error="verifyImg"
          @load="verifyImg"
        />
      </v-col>
      <v-col class="col-12 col-md-6 text-left">
        <v-divider class="secondary" />
        <h2 class="secondary--text">
          Detalhes
        </h2>
        <p>
          Edições: {{ editions.join('ª, ') }}ª
        </p>
        <p>
          Marca: {{ entry.brand || '-' }}
        </p>
        <p>
          Modelo: {{ entry.car || '-' }}
        </p>
        <p>
          Ano {{ entry.year || '-' }}
        </p>
        <v-divider class="secondary" />
        <h2 class="secondary--text">
          Estatísticas
        </h2>
        <p>Melhor: {{ best || '-' }}</p>
        <p>Média: {{ avg || '-' }}</p>
        <p>Pior: {{ worst || '-' }}</p>
      </v-col>
    </v-row>
    <v-container
      v-for="videoEntry of videos"
      :key="videoEntry.video"
      class="mt-5 pa-0"
    >
      <v-divider class="secondary" />
      <EntryVideo
        :entry="videoEntry"
      />
    </v-container>
  </v-container>
</template>

<script>
import EntryVideo from '~/components/EntryVideo/EntryVideo.vue'
import { milliToStr, strToMilli } from '~/tools/TimeUtils'

export default {
  name: 'EntryPage',
  components: {
    EntryVideo
  },
  fetchOnServer: false,
  data () {
    return {
      avg: '-',
      best: '-',
      description: 'Detalhes do piloto/carro que andou no Hotlap.',
      editions: [],
      entries: [],
      entry: {
        brand: this.$route.query.brand,
        car: this.$route.query.car,
        name: this.$route.query.name,
        year: this.$route.query.year
      },
      img: '',
      title: 'Inscrição do HotLap',
      videos: [],
      worst: '-'
    }
  },
  async fetch () {
    this.entry.brand = this.$route.query.brand === 'null' ? null : this.$route.query.brand
    this.entry.car = this.$route.query.car === 'null' ? null : this.$route.query.car
    this.entry.name = this.$route.query.name === 'null' ? null : this.$route.query.name
    this.entry.year = this.$route.query.year === 'null' ? null : parseInt(this.$route.query.year)
    this.img = `/img/entries/${this.entry.name} ${this.entry.brand} ${this.entry.car} ${this.entry.year}.webp`.toLowerCase()

    const editions = await this.$axios.$get('/results/editions.json')
    const results = await this.$axios.$get('/results/results.json')
    const entryResults = results.filter((entry) => {
      return entry.brand === this.entry.brand &&
        entry.car === this.entry.car &&
        entry.name === this.entry.name &&
        entry.year === this.entry.year
    }).reverse()
    this.entries = entryResults.map((entry) => {
      return {
        ...entry,
        edition: editions[entry.edition - 1]
      }
    })
    this.editions = entryResults.map(entry => entry.edition)
    if (this.editions.length) {
      const sortedResults = entryResults.map((entry) => {
        return {
          ...entry,
          time: strToMilli(entry.time)
        }
      }).sort((a, b) => a.time - b.time)
      this.avg = milliToStr(sortedResults.reduce((acc, entry) => acc + entry.time, 0) / sortedResults.length)
      this.best = milliToStr(sortedResults[0].time)
      this.worst = milliToStr(sortedResults.pop().time)
      this.videos = this.entries.filter(entry => entry.video)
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
          content: 'https://hotlap.albertowd.dev/img/meta/entry.webp',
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
          content: 'https://hotlap.albertowd.dev/entry',
          hid: 'og:url',
          name: 'og:url'
        }
      ],
      title: this.title
    }
  },
  methods: {
    verifyImg (_url) {
      if (this.$refs.img.$data.image.width !== 853 && this.img !== '/img/entries/car.webp') {
        this.img = '/img/entries/car.webp'
      }
    }
  }
}
</script>

<style scoped>
.border {
  border: 3px solid #1fcbb1;
}
</style>

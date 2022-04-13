import Vue from 'vue'

import { strToMilli } from '~/tools/TimeUtils'

export default Vue.extend({
  name: 'EntryRow',
  fetchOnServer: false,
  data (): any {
    return {
      bestFilterEnabled: true,
      entries: [],
      loading: true,
      perPage: 15,
      search: ''
    }
  },
  async fetch (): Promise<void> {
    const results: any[] = await this.$axios.$get('/results/results.json')
    const sortedEntries: any[] = results.map((entry: any) => {
      return {
        ...entry,
        timeMs: strToMilli(entry.time)
      }
    }).sort((a: any, b: any) => a.timeMs - b.timeMs)
    this.entries = sortedEntries.map((entry, index) => {
      return {
        ...entry,
        isBest: this.isBestLap(entry, index, sortedEntries),
        position: index + 1
      }
    })
    this.loading = false
  },
  computed: {
    headers () {
      return [
        {
          align: 'start',
          filterable: false,
          sortable: false,
          text: '#',
          value: 'position'
        },
        {
          align: 'center',
          sortable: true,
          text: 'Marca',
          value: 'brand'
        },
        {
          align: 'start',
          sortable: true,
          text: 'Modelo',
          value: 'car'
        },
        {
          align: 'center',
          sortable: true,
          text: 'Ano',
          value: 'year'
        },
        {
          align: 'start',
          sortable: true,
          text: 'Piloto(a)',
          value: 'name'
        },
        {
          align: 'end',
          filter: (_value: string, _search: string | null, item: any): boolean => {
            return this.bestFilterEnabled ? item.isBest : true
          },
          sortable: true,
          text: 'Tempo',
          value: 'timeMs'
        },
        {
          align: 'start',
          sortable: true,
          text: 'Edição',
          value: 'edition'
        }
      ]
    }
  },
  methods: {
    isBestLap (entry: any, index: number, sortedEntries: any[]): boolean {
      return sortedEntries.slice(0, index).findIndex((sortedEntry: any): boolean => {
        return entry.brand === sortedEntry.brand &&
          entry.car === sortedEntry.car &&
          entry.name === sortedEntry.name &&
          entry.year === sortedEntry.year
      }) === -1
    },
    entryClass (item: any): string {
      return item.position < 4 ? 'primary--text' : 'secondary--text'
    }
  }
})

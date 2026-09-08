import type { Entry } from '~/types/hotlap'
import { strToMilli } from '~/utils/TimeUtils'

/** An entry ranked against every other lap ever set. */
interface RankedEntry extends Entry {
  isBest: boolean
  position: number
  timeMs: number
}

/**
 * True when no earlier (faster) lap belongs to the same driver/car, i.e. this
 * row is that driver's personal best.
 */
function isBestLap (entry: Entry, index: number, sorted: Entry[]): boolean {
  return sorted.slice(0, index).findIndex(other =>
    entry.brand === other.brand
    && entry.car === other.car
    && entry.name === other.name
    && entry.year === other.year
  ) === -1
}

export default defineComponent({
  name: 'EntryTable',
  setup () {
    const bestFilterEnabled = ref(true)
    const search = ref('')
    const perPage = 15

    const { data, status } = useAsyncData('entries', async (): Promise<RankedEntry[]> => {
      const results = await $fetch<Entry[]>('/results/results.json')
      const sorted = results
        .map(entry => ({ ...entry, timeMs: strToMilli(entry.time ?? '') }))
        .sort((a, b) => a.timeMs - b.timeMs)
      return sorted.map((entry, index) => ({
        ...entry,
        isBest: isBestLap(entry, index, sorted),
        position: index + 1
      }))
    })

    // Vuetify 3 dropped per-header `filter` functions, so narrow the rows here.
    const entries = computed(() => {
      const all = data.value ?? []
      return bestFilterEnabled.value ? all.filter(entry => entry.isBest) : all
    })

    const headers = [
      { align: 'start', key: 'position', sortable: false, title: '#' },
      { align: 'center', key: 'brand', title: 'Marca' },
      { align: 'start', key: 'car', title: 'Modelo' },
      { align: 'center', key: 'year', title: 'Ano' },
      { align: 'start', key: 'name', title: 'Piloto(a)' },
      { align: 'end', key: 'timeMs', title: 'Tempo' },
      { align: 'start', key: 'edition', title: 'Edição' }
    ] as const

    /** Highlights the overall podium, replacing Vuetify 2's `item-class`. */
    function rowProps ({ item }: { item: RankedEntry }) {
      return { class: item.position < 4 ? 'text-primary' : 'text-secondary' }
    }

    // Vuetify 3+ collapsed `no-data-text` and `no-results-text` into the single
    // `no-data-text` prop, so pick the wording from whether rows exist at all.
    const noDataText = computed(() =>
      data.value?.length ? 'Filtro não achou resultados.' : 'Sem dados.'
    )

    return {
      bestFilterEnabled,
      entries,
      headers,
      loading: computed(() => status.value === 'pending'),
      noDataText,
      perPage,
      rowProps,
      search
    }
  }
})

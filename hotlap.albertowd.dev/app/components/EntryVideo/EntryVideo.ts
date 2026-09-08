import type { PropType } from 'vue'
import DateWeather from '~/components/DateWeather/DateWeather.vue'
import YoutubePlayer from '~/components/YoutubePlayer/YoutubePlayer.vue'
import type { EntryWithEdition } from '~/types/hotlap'

export default defineComponent({
  name: 'EntryVideo',
  components: {
    DateWeather,
    YoutubePlayer
  },
  props: {
    entry: {
      required: true,
      type: Object as PropType<EntryWithEdition>
    }
  }
})

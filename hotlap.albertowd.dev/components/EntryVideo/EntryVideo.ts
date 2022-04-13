import Vue from 'vue'

import DateWeather from '~/components/DateWeather/DateWeather'
import YoutubePlayer from '~/components/YoutubePlayer/YoutubePlayer'

export default Vue.extend({
  name: 'EntryVideo',
  components: {
    DateWeather,
    YoutubePlayer
  },
  props: {
    entry: {
      default () {
        return {
          brand: '-',
          car: '-',
          edition: {
            bugs: false,
            clouds: false,
            date: 'now',
            edition: 0,
            light: false,
            rain: false,
            snow: false
          },
          name: '-',
          time: '-',
          year: 0
        }
      },
      type: Object
    }
  }
})

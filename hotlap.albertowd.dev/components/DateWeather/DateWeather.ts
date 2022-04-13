import Vue from 'vue'

export default Vue.extend({
  name: 'DateWeather',
  props: {
    bugs: {
      default: false,
      type: Boolean
    },
    clouds: {
      default: false,
      type: Boolean
    },
    light: {
      default: false,
      type: Boolean
    },
    rain: {
      default: false,
      type: Boolean
    },
    snow: {
      default: false,
      type: Boolean
    }
  }
})

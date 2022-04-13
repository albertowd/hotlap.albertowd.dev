import Vue from 'vue'

export default Vue.extend({
  name: 'VPFooter',
  props: {
    absolute: {
      default: false,
      type: Boolean
    }
  }
})

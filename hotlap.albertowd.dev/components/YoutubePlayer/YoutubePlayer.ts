import Vue from 'vue'

export default Vue.extend({
  name: 'YoutubePlayer',
  props: {
    video: {
      default: '',
      type: String
    }
  },
  data () {
    return {
      url: this.video ? this.video.substring(this.video.indexOf('v=') + 2) : ''
    }
  }
})

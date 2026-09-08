export default defineComponent({
  name: 'YoutubePlayer',
  props: {
    video: { default: '', type: String }
  },
  setup (props) {
    const url = computed(() =>
      props.video ? props.video.substring(props.video.indexOf('v=') + 2) : ''
    )
    return { url }
  }
})

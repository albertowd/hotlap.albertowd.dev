<template>
  <v-container class="yt-video">
    <iframe
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen
      frameborder="0"
      height="480"
      :src="`https://www.youtube.com/embed/${url}?origin=https://hotlap.albertowd.dev/`"
      title="Vídeo de volta do HotLap"
      type="text"
      width="853"
    />
  </v-container>
</template>

<script lang="ts" src="./YoutubePlayer.ts" />

<style scoped src="./YoutubePlayer.css" />

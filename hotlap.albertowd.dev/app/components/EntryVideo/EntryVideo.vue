<template>
  <v-container class="pa-0">
    <h2 class="text-secondary">
      {{ entry.name }} {{ entry.time }}
    </h2>
    <h3>{{ entry.brand || '' }} {{ entry.car || '' }} {{ entry.year || '' }}</h3>
    <p class="text-secondary">
      {{ entry.edition.edition }}ª Edição - {{ new Date(entry.edition.date).toLocaleDateString() }}
    </p>
    <DateWeather
      :bugs="entry.edition.bugs"
      :clouds="entry.edition.clouds"
      :light="entry.edition.light"
      :rain="entry.edition.rain"
      :snow="entry.edition.snow"
    />
    <YoutubePlayer :video="entry.video ?? ''" />
  </v-container>
</template>

<script lang="ts" src="./EntryVideo.ts" />

<style scoped src="./EntryVideo.css" />

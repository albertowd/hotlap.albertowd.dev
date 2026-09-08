<template>
  <v-row class="pa-5 text-center">
    <v-col />
    <v-col cols="2">
      <v-icon
        class="text-primary"
        :class="{ 'weather-icon--off': !clouds }"
      >
        mdi-cloud
      </v-icon>
    </v-col>
    <v-col cols="2">
      <v-icon class="text-primary">
        mdi-{{ light ? 'white-balance-sunny' : 'moon-waxing-crescent' }}
      </v-icon>
    </v-col>
    <v-col cols="2">
      <v-icon
        class="text-primary"
        :class="{ 'weather-icon--off': !rain }"
      >
        mdi-water
      </v-icon>
    </v-col>
    <v-col cols="2">
      <v-icon
        class="text-primary"
        :class="{ 'weather-icon--off': !snow }"
      >
        mdi-snowflake
      </v-icon>
    </v-col>
    <v-col cols="2">
      <v-icon
        class="text-primary"
        :class="{ 'weather-icon--off': !bugs }"
      >
        mdi-ladybug
      </v-icon>
    </v-col>
    <v-col />
  </v-row>
</template>

<script lang="ts" src="./DateWeather.ts" />

<style scoped src="./DateWeather.css" />

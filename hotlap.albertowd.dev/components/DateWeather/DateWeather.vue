<template>
  <v-row class="pa-5 text-center">
    <v-col class="col" />
    <v-col class="col-2">
      <v-icon
        :class="clouds ? 'primary--text' : ''"
        :disabled="!clouds"
      >
        mdi-cloud
      </v-icon>
    </v-col>
    <v-col class="col-2">
      <v-icon class="primary--text">
        mdi-{{ light ? 'white-balance-sunny' : 'moon-waxing-crescent' }}
      </v-icon>
    </v-col>
    <v-col class="col-2">
      <v-icon
        class="primary--text"
        :disabled="!rain"
      >
        mdi-water
      </v-icon>
    </v-col>
    <v-col class="col-2">
      <v-icon
        class="primary--text"
        :disabled="!snow"
      >
        mdi-snowflake
      </v-icon>
    </v-col>
    <v-col class="col-2">
      <v-icon
        class="primary--text"
        :disabled="!bugs"
      >
        mdi-ladybug
      </v-icon>
    </v-col>
    <v-col class="col" />
  </v-row>
</template>

<script lang="ts" src="./DateWeather.ts" />
<style scoped src="./DateWeather.css" />

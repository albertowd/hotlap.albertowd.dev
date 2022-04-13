<template>
  <v-container class="px-0">
    <v-row>
      <v-col class="col-12 col-md-6">
        <v-checkbox
          v-model="bestFilterEnabled"
          label="Melhor por Piloto"
        />
      </v-col>
      <v-col class="col-12 col-md-6">
        <v-text-field
          v-model="search"
          append-icon="mdi-magnify"
          label="Search"
          single-line
          hide-details
        />
      </v-col>
    </v-row>
    <v-data-table
      :headers="headers"
      :items="entries"
      :item-class="entryClass"
      :items-per-page="perPage"
      :loading="loading"
      :search="search"
      class="elevation-1"
      dense
      item-key="position"
      loading-text="Loading entries..."
      no-data-text="Sem dados."
      no-results-text="Filtro não achou resultados."
    >
      <template #item.brand="{ item }">
        <v-img
          :alt="item.brand"
          class="d-inline-block"
          contain
          max-height="24px"
          max-width="24px"
          :src="`/img/logos/${item.brand}.webp`"
        />
      </template>
      <template #item.edition="{ item }">
        <a
          href="editions"
          title="Link para as edições"
        >
          {{ item.edition }}ª
        </a>
      </template>
      <template #item.name="{ item }">
        <a
          title="Detalhes da inscrição"
          :href="`entry?brand=${item.brand}&car=${item.car}&name=${item.name}&year=${item.year}`"
        >
          @
        </a>
        {{ item.name }}
      </template>
      <template #item.timeMs="{ item }">
        {{ item.time }}
      </template>
    </v-data-table>
  </v-container>
</template>

<script lang="ts" src="./EntryTable.ts" />
<style scoped src="./EntryTable.css" />

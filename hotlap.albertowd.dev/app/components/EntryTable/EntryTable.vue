<template>
  <v-container class="px-0">
    <v-row>
      <v-col
        cols="12"
        md="6"
      >
        <v-checkbox
          v-model="bestFilterEnabled"
          color="primary"
          hide-details
          label="Melhor por Piloto"
        />
      </v-col>
      <v-col
        cols="12"
        md="6"
      >
        <v-text-field
          v-model="search"
          append-inner-icon="mdi-magnify"
          hide-details
          label="Search"
          single-line
          variant="underlined"
        />
      </v-col>
    </v-row>
    <v-data-table
      class="elevation-1"
      density="compact"
      :headers="headers"
      item-value="position"
      :items="entries"
      :items-per-page="perPage"
      :loading="loading"
      loading-text="Loading entries..."
      :no-data-text="noDataText"
      :row-props="rowProps"
      :search="search"
    >
      <template #item.brand="{ item }">
        <v-img
          :alt="item.brand"
          class="d-inline-block"
          height="24"
          :src="`/img/logos/${item.brand}.webp`"
          width="24"
        />
      </template>
      <template #item.edition="{ item }">
        <NuxtLink
          title="Link para as edições"
          to="/editions"
        >
          {{ item.edition }}ª
        </NuxtLink>
      </template>
      <template #item.name="{ item }">
        <NuxtLink
          title="Detalhes da inscrição"
          :to="{
            path: '/entry',
            query: {
              brand: String(item.brand),
              car: String(item.car),
              name: String(item.name),
              year: String(item.year)
            }
          }"
        >
          @
        </NuxtLink>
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

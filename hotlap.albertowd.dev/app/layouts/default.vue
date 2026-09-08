<template>
  <v-app>
    <v-app-bar absolute>
      <v-app-bar-nav-icon @click.stop="drawer = !drawer">
        <v-img
          alt="Logo e menu."
          height="32"
          src="/img/logo_velopark.webp"
          width="32"
        />
      </v-app-bar-nav-icon>
      <v-toolbar-title>{{ title }}</v-toolbar-title>
    </v-app-bar>
    <v-navigation-drawer
      v-model="drawer"
      absolute
      :rail="rail"
    >
      <v-list nav>
        <v-list-item
          v-for="item in items"
          :key="item.to"
          exact
          :prepend-icon="item.icon"
          :title="item.title"
          :to="item.to"
        />
      </v-list>
      <v-spacer />
      <v-list nav>
        <v-list-item>
          <v-btn
            icon
            size="small"
            variant="text"
            @click.stop="rail = !rail"
          >
            <v-icon>
              {{ rail ? 'mdi-chevron-right' : 'mdi-chevron-left' }}
            </v-icon>
          </v-btn>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>
    <v-main>
      <v-container>
        <slot />
      </v-container>
    </v-main>
    <VPFooter absolute />
  </v-app>
</template>

<script setup lang="ts">
import VPFooter from '~/components/VPFooter/VPFooter.vue'

const drawer = ref(false)
const rail = ref(false)
const title = 'HotLap'

const items = [
  { icon: 'mdi-trophy', title: 'Classificação', to: '/' },
  { icon: 'mdi-calendar', title: 'Edições', to: '/editions' },
  { icon: 'mdi-go-kart-track', title: 'Pista', to: '/track' },
  { icon: 'mdi-youtube', title: 'Vídeos', to: '/videos' },
  { icon: 'mdi-information', title: 'Sobre', to: '/about' }
]
</script>

<style scoped>
/* Vuetify 3+ renders the drawer body as a block, so v-spacer cannot grow;
   make it a column so the rail toggle stays pinned to the bottom. */
:deep(.v-navigation-drawer__content) {
  display: flex;
  flex-direction: column;
}
</style>

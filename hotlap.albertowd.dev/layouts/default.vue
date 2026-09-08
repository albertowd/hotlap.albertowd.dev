<template>
  <v-app dark>
    <v-navigation-drawer
      v-model="drawer"
      :absolute="!fixed"
      :clipped="true"
      :mini-variant="miniVariant"
      app
    >
      <v-list>
        <v-list-item
          v-for="(item, i) in items"
          :key="i"
          :to="item.to"
          router
          exact
        >
          <v-list-item-action>
            <v-icon>{{ item.icon }}</v-icon>
          </v-list-item-action>
          <v-list-item-content>
            <v-list-item-title>{{ item.title }}</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list>
      <v-spacer />
      <v-list>
        <v-list-item>
          <v-list-item-action>
            <v-btn
              icon
              small
              @click.stop="miniVariant = !miniVariant"
            >
              <v-icon>
                mdi-format-textdirection-{{
                  miniVariant ? "l-to-r" : "r-to-l"
                }}
              </v-icon>
            </v-btn>
          </v-list-item-action>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>
    <v-app-bar
      :absolute="!fixed"
      :clipped-left="true"
      app
    >
      <v-app-bar-nav-icon
        @click.stop="drawer = !drawer"
      >
        <v-img alt="Logo e menu." contain src="/img/logo_velopark.webp" max-width="32px" />
      </v-app-bar-nav-icon>
      <v-toolbar-title>{{ title }}</v-toolbar-title>
    </v-app-bar>
    <v-main>
      <v-container>
        <Nuxt />
      </v-container>
    </v-main>
    <VPFooter :absolute="!fixed" />
  </v-app>
</template>

<script>
import VPFooter from '~/components/VPFooter/VPFooter.vue'

export default {
  name: 'DefaultLayout',
  components: {
    VPFooter
  },
  data () {
    return {
      drawer: false,
      fixed: false,
      items: [
        {
          icon: 'mdi-trophy',
          title: 'Classificação',
          to: '/'
        },
        {
          icon: 'mdi-calendar',
          title: 'Edições',
          to: '/editions'
        },
        {
          icon: 'mdi-go-kart-track',
          title: 'Pista',
          to: '/track'
        },
        {
          icon: 'mdi-youtube',
          title: 'Vídeos',
          to: '/videos'
        },
        {
          icon: 'mdi-information',
          title: 'Sobre',
          to: '/about'
        }
      ],
      miniVariant: false,
      title: 'HotLap'
    }
  }
}
</script>

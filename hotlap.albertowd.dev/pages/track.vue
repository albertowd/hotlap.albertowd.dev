<template>
  <v-container>
    <h1 class="primary--text text-center">
      A Pista
    </h1>
    <p>
      Atualmente o Velopark usa a pista VP1500 do kartódromo para o hotlap, pois
      é uma pista menor e com menos velocidade que o autódromo original. Isto
      possibilita que pilotos amadores e carros de rua possam usufruir do evento
      com menos riscos a sua segurança e as demais.
    </p>
    <v-row>
      <v-col class="col-12 col-md-6">
        <v-img
          alt="Imagem da pista vista de cima."
          contain
          max-height="512px"
          src="/img/vp1500.webp"
        />
      </v-col>
      <v-col class="col-12 col-md-6">
        <v-divider class="secondary" />
        <h2 class="secondary--text">
          Comprimento
        </h2>
        <p>1500m</p>
        <v-divider class="secondary" />
        <h2 class="secondary--text">
          Localização
        </h2>
        <p>
          BR-386 km 428 Tabai, Nova Santa Rita - RS, 92480-000
        </p>
        <a
          href="https://goo.gl/maps/tCBr2QLFzj9E2sX87"
          title="Google maps do local"
        >
          29°49'17.0"S 51°19'27.3"W (Mapa)
        </a>
        <v-divider class="secondary" />
        <h2 class="secondary--text">
          Sentido
        </h2>
        <p>
          Horário
        </p>
        <v-divider class="secondary" />
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  name: 'TrackPage',
  data () {
    return {
      description: 'Informações sobre a pista do HotLap.',
      title: 'A Pista do HotLap'
    }
  },
  head () {
    return {
      meta: [
        // hid is used as unique identifier. Do not use `vmid` for it as it will not work
        {
          content: this.title,
          hid: 'apple-mobile-web-app-title',
          name: 'apple-mobile-web-app-title'
        },
        {
          content: this.description,
          hid: 'description',
          name: 'description'
        },
        {
          content: this.description,
          hid: 'og:description',
          name: 'og:description'
        },
        {
          content: 'https://hotlap.albertowd.dev/img/meta/track.webp',
          hid: 'og:image',
          name: 'og:image'
        },
        {
          content: 'pt_BR',
          hid: 'og:locale',
          name: 'og:locale'
        },
        {
          content: this.title,
          hid: 'og:title',
          name: 'og:title'
        },
        {
          content: 'https://hotlap.albertowd.dev/track',
          hid: 'og:url',
          name: 'og:url'
        }
      ],
      title: this.title
    }
  }
}
</script>

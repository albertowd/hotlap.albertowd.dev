<template>
  <v-container>
    <h1 class="text-primary text-center">
      A Pista
    </h1>
    <p>
      Atualmente o Velopark usa a pista VP1500 do kartódromo para o hotlap, pois
      é uma pista menor e com menos velocidade que o autódromo original. Isto
      possibilita que pilotos amadores e carros de rua possam usufruir do evento
      com menos riscos a sua segurança e as demais.
    </p>
    <v-row>
      <v-col
        cols="12"
        md="6"
      >
        <v-img
          alt="Imagem da pista vista de cima."
          max-height="512"
          src="/img/vp1500.webp"
          width="100%"
        />
      </v-col>
      <v-col
        cols="12"
        md="6"
      >
        <v-divider class="secondary" />
        <h2 class="text-secondary">
          Comprimento
        </h2>
        <p>1500m</p>
        <v-divider class="secondary" />
        <h2 class="text-secondary">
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
        <h2 class="text-secondary">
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

<script setup lang="ts">
useHotlapSeo({
  description: 'Informações sobre a pista do HotLap.',
  image: 'track.webp',
  path: '/track',
  title: 'A Pista do HotLap'
})
</script>

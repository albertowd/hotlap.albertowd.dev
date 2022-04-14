<template>
  <v-container>
    <h1 class="primary--text text-center">
      Sobre o HotLap Velopark
    </h1>
    <p>
      O evento tem como objetivo a confraternização dos amantes de automobilismo
      amador no Rio Grande do Sul e é aberto para visitantes (pago somente o
      estacionamento).
    </p>
    <p>
      Cada piloto tem direito a entrar na pista durante o evento para fazer
      voltas que serão cronometradas pela direção de pista e disponibilizada em
      uma televisão no local.
    </p>
    <p>
      Ao final do evento também é distribuído os resultados finais e volta a
      volta de cada piloto.
    </p>
    <v-divider class="secondary" />
    <h2 class="secondary--text">
      O Regulamento
    </h2>
    <p>
      Cada evento usufrui de um regulamento, porém os princípios são os mesmos:
      <ul>
        <li>Carro deve estar emplacado</li>
        <li>Uso obrigatório de capacete</li>
        <li>O carro precisa seguir a fila de entrada ä pista</li>
        <li>Entrada limitada por dois ou três carros por vez na pista</li>
        <li>Cada entrada dá direito a fazer 3 voltas rápidas cronometradas.</li>
        <li>Piloto pode seguir para o final da fila ao final da sua entrada.</li>
      </ul>
    </p>
    <v-divider class="secondary" />
    <h2 class="secondary--text">
      Agenda
    </h2>
    <p>
      Os eventos não são agendados, podem ocorrer mensalmente como podem não
      ocorrer como aconteceu durante a pandemia. Porém assim que confirmados os
      mesmos são publicados na conta do
      <a
        href="https://www.facebook.com/Velopark/"
        title="Facebook do Velopark."
      >
        Facebook
      </a>,
      <a
        href="https://www.instagram.com/velopark/"
        title="Instagram do Velopark."
      >
        Instagram
      </a>
      e
      <a
        href="https://twitter.com/velopark"
        title="Twitter do Velopark."
      >
        Instagram
      </a> do Velopark.
    </p>
    <v-divider class="secondary" />
    <h2 class="secondary--text">
      O Site
    </h2>
    <p>
      Este não é o site oficial do evento, apenas um projeto feito separadamente
      do Velopark para que se tenha o histórico dos tempos registrados nos
      eventos realizados.
    </p>
    <p>
      Assim como os carros, os nomes dos pilotos podem ser filtrados ou
      alterados de acordo com o real desejo do participante do evento. Se
      desejado, o piloto pode requisitar o upload de fotos e adição de vídeos do
      <a href="https://www.youtube.com" title="Link para o Youtube.">Youtube</a>
      entrando em contato.
    </p>
    <v-divider class="secondary" />
  </v-container>
</template>

<script>
export default {
  name: 'AboutPage',
  data () {
    return {
      description: 'Informações e dúvidas sobre o HotLap Velopark.',
      title: 'Sobre o Hotlap Velopark.'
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
          content: 'https://hotlap.albertowd.dev/img/meta/about.webp',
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
          content: 'https://hotlap.albertowd.dev/about',
          hid: 'og:url',
          name: 'og:url'
        }
      ],
      title: this.title
    }
  }
}
</script>

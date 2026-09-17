<script setup>
import Apresentacao from './Apresentacao.vue'
import Informacoes from './Informacoes.vue';
</script>

<template>
  <v-app>
    <v-main
      class="d-flex flex-column"
      style="min-height: 100dvh"
    >
      <div class="portfolio-content">
        <Apresentacao />
        <Informacoes />
      </div>
    </v-main>
  </v-app>
</template>

<style scoped>
.portfolio-content {
  width: min(640px, calc(100% - 40px));
  margin-inline: auto;
  padding-block: 48px;
}

@media (max-width: 600px) {
  .portfolio-content {
    padding-block: 32px;
  }
}
</style>

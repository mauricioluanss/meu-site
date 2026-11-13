<script setup>
import foto from '../assets/eu.jpg'
</script>

<template>
  <v-container class="presentation text-center">
    <v-img
      :src="foto"
      alt="Mauricio Luan"
      width="100"
      height="100"
      class="rounded-circle mx-auto mb-4"
    />

    <h1>Mauricio Luan</h1>
    <p>Desenvolvedor de Software</p>

  </v-container>
</template>

<style scoped>
.presentation {
  padding: 0;
}

.presentation h1 {
  font-size: 1.4rem;
  font-weight: 600;
  line-height: 1.4;
}

.presentation p {
  margin-top: 4px;
  font-size: 0.8rem;
  font-weight: 400;
  color: #656760;
}

.presentation-divider {
  margin-top: 24px;
  border: 0;
  border-top: 1px solid #272b2726;
}
</style>

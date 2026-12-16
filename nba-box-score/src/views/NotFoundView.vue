<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="not-found">
    <h1>404</h1>
    <p>Táto stránka neexistuje.</p>
    <RouterLink :to="{ name: 'home' }">Späť na domov</RouterLink>
  </div>
</template>

<style scoped>
.not-found {
  text-align: center;
}

.not-found p {
  margin: 10px 0 20px;
}
</style>

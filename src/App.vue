<script setup>
import { RouterView } from 'vue-router'
import TheNavigation from './components/TheNavigation.vue'
</script>

<template>
  <TheNavigation />
  <div class="container">
    <RouterView :key="$route.fullPath" />
  </div>
  <footer>Dáta: ESPN API</footer>
</template>

<style scoped>
.container {
  padding: 30px 20px 60px;
}

footer {
  text-align: center;
  color: #888;
  font-size: 0.9rem;
  padding: 20px;
  border-top: 1px solid #d4d4d4;
}
</style>

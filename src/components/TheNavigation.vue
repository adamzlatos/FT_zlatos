<script setup>
import { RouterLink } from 'vue-router'
import { useDiaryStore } from '../stores/diary'

const diary = useDiaryStore()
</script>

<template>
  <nav class="nav">
    <RouterLink :to="{ name: 'home' }" class="logo">NBA Box Score</RouterLink>
    <RouterLink :to="{ name: 'home' }">Domov</RouterLink>
    <RouterLink :to="{ name: 'vysledky' }">Výsledky</RouterLink>
    <RouterLink :to="{ name: 'dennik' }">Denník ({{ diary.pocetZapasov }})</RouterLink>
    <RouterLink :to="{ name: 'statistiky' }">Štatistiky</RouterLink>
  </nav>
</template>

<style scoped>
.nav {
  background: #2c3e50;
  border-bottom: 5px solid #e8772e;
  padding: 20px 30px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}

.nav a {
  color: white;
  opacity: 0.7;
}

.nav a:hover,
.nav a.router-link-active {
  opacity: 1;
}

.nav .logo {
  font-size: 1.5rem;
  opacity: 1;
  margin-right: auto;
}
</style>

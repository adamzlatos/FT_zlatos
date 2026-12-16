<script setup>
import { onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useResultsStore } from '../stores/results'
import { useDiaryStore } from '../stores/diary'
import GameCard from '../components/GameCard.vue'
import InfoMessage from '../components/InfoMessage.vue'

const results = useResultsStore()
const diary = useDiaryStore()

function hodnotenieZapasu(id) {
  const zapis = diary.najdiZapis(id)
  if (zapis) return zapis.hodnotenie
  return 0
}

onMounted(() => {
  results.nacitajZapasy()
})
</script>

<template>
  <div class="results">
    <h1>Výsledky</h1>

    <div class="datum">
      <button class="btn" @click="results.posunDen(-1)">Predošlý deň</button>
      <input v-model="results.datum" type="date" class="input" @change="results.nacitajZapasy()" />
      <button class="btn" @click="results.posunDen(1)">Ďalší deň</button>
    </div>
    <p class="poznamka">Dátum je podľa amerického času, u nás sa tie zápasy hrajú v noci.</p>

    <InfoMessage v-if="results.nacitava" text="Načítavam..." />
    <InfoMessage v-else-if="results.chyba" :text="results.chyba" chyba />
    <InfoMessage v-else-if="results.zapasy.length === 0" text="V tento deň sa nehral žiadny zápas." />
    <div v-else class="karty">
      <RouterLink v-for="zapas in results.zapasy" :key="zapas.id" :to="{ name: 'zapas', params: { id: zapas.id } }">
        <GameCard :zapas="zapas" :hodnotenie="hodnotenieZapasu(zapas.id)" />
      </RouterLink>
    </div>
  </div>
</template>

<style scoped>
.datum {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.poznamka {
  color: #888;
  font-size: 0.9rem;
  margin: 10px 0 20px;
}
</style>

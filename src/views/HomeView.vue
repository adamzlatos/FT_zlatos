<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useDiaryStore } from '../stores/diary'
import StatBox from '../components/StatBox.vue'
import GameCard from '../components/GameCard.vue'
import InfoMessage from '../components/InfoMessage.vue'

const diary = useDiaryStore()

const posledneZapisy = computed(() => diary.zapisy.slice(-3).reverse())

const najcastejsiTim = computed(() => {
  if (diary.videneTimy.length === 0) return '-'
  return diary.videneTimy[0].skratka
})
</script>

<template>
  <div class="home">
    <h1>NBA Box Score</h1>
    <p>
      Výsledky NBA zápasov aj so štatistikami hráčov. Zápasy, ktoré si videl, si môžeš zapísať do
      denníka a ohodnotiť.
    </p>

    <h2>Prehľad</h2>
    <div class="boxy">
      <StatBox nazov="Pozreté zápasy" :hodnota="diary.pocetZapasov" />
      <StatBox nazov="Priemerné hodnotenie" :hodnota="diary.priemerneHodnotenie" />
      <StatBox nazov="Najčastejší tím" :hodnota="najcastejsiTim" />
    </div>

    <h2>Naposledy pridané</h2>
    <InfoMessage v-if="posledneZapisy.length === 0" text="Denník je zatiaľ prázdny." />
    <div v-else class="karty">
      <RouterLink v-for="zapis in posledneZapisy" :key="zapis.id" :to="{ name: 'zapas', params: { id: zapis.id } }">
        <GameCard :zapas="zapis.zapas" :hodnotenie="zapis.hodnotenie" />
      </RouterLink>
    </div>
  </div>
</template>

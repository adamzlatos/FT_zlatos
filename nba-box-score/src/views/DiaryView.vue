<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useDiaryStore } from '../stores/diary'
import GameCard from '../components/GameCard.vue'
import InfoMessage from '../components/InfoMessage.vue'

const diary = useDiaryStore()

const vybranyTim = ref('')
const zoradenie = ref('datum')

const zobrazeneZapisy = computed(() => {
  const vysledok = []
  for (const zapis of diary.zapisy) {
    const hral = zapis.zapas.hostia.skratka === vybranyTim.value || zapis.zapas.domaci.skratka === vybranyTim.value
    if (vybranyTim.value === '' || hral) {
      vysledok.push(zapis)
    }
  }

  if (zoradenie.value === 'hodnotenie') {
    vysledok.sort((a, b) => b.hodnotenie - a.hodnotenie)
  } else {
    vysledok.sort((a, b) => new Date(b.zapas.datum) - new Date(a.zapas.datum))
  }
  return vysledok
})

function vymaz(id) {
  if (confirm('Naozaj vymazať z denníka?')) {
    diary.vymazZapis(id)
  }
}
</script>

<template>
  <div class="diary">
    <h1>Denník</h1>

    <div v-if="diary.pocetZapasov > 0">
      <div class="filtre">
        <select v-model="vybranyTim" class="input">
          <option value="">Všetky tímy</option>
          <option v-for="tim in diary.videneTimy" :key="tim.skratka" :value="tim.skratka">{{ tim.nazov }}</option>
        </select>
        <select v-model="zoradenie" class="input">
          <option value="datum">Najnovšie</option>
          <option value="hodnotenie">Najlepšie hodnotené</option>
        </select>
      </div>

      <div class="karty">
        <div v-for="zapis in zobrazeneZapisy" :key="zapis.id">
          <RouterLink :to="{ name: 'zapas', params: { id: zapis.id } }">
            <GameCard :zapas="zapis.zapas" :hodnotenie="zapis.hodnotenie" />
          </RouterLink>
          <p v-if="zapis.hracZapasu">Hráč zápasu: {{ zapis.hracZapasu }}</p>
          <p v-if="zapis.poznamka" class="poznamka">{{ zapis.poznamka }}</p>
          <button class="btn" @click="vymaz(zapis.id)">Vymazať</button>
        </div>
      </div>
    </div>

    <div v-else>
      <InfoMessage text="Denník je zatiaľ prázdny. Vyber si zápas vo výsledkoch a ohodnoť ho." />
    </div>
  </div>
</template>

<style scoped>
.filtre {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.karty p {
  margin-top: 10px;
}

.poznamka {
  font-style: italic;
  color: #666;
}

.karty .btn {
  margin-top: 10px;
}
</style>

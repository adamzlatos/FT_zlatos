<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useResultsStore } from '../stores/results'
import { useDiaryStore } from '../stores/diary'
import TeamBadge from '../components/TeamBadge.vue'
import StarRating from '../components/StarRating.vue'
import QuarterTable from '../components/QuarterTable.vue'
import PlayerTable from '../components/PlayerTable.vue'
import InfoMessage from '../components/InfoMessage.vue'

const props = defineProps({
  id: { type: String, required: true },
})

const results = useResultsStore()
const diary = useDiaryStore()
const router = useRouter()

const hodnotenie = ref(0)
const hracZapasu = ref('')
const poznamka = ref('')

const zapas = computed(() => results.detail)
const zapis = computed(() => diary.najdiZapis(props.id))

const cas = computed(() => {
  const datum = new Date(zapas.value.datum)
  let minuty = datum.getMinutes()
  if (minuty < 10) minuty = '0' + minuty
  return datum.toLocaleDateString('sk-SK') + ' ' + datum.getHours() + ':' + minuty
})

function nastavHodnotenie(cislo) {
  hodnotenie.value = cislo
}

function uloz() {
  diary.ulozZapis(zapas.value, hodnotenie.value, poznamka.value, hracZapasu.value)
  router.push({ name: 'dennik' })
}

function vymaz() {
  if (confirm('Naozaj vymazať z denníka?')) {
    diary.vymazZapis(props.id)
    hodnotenie.value = 0
    hracZapasu.value = ''
    poznamka.value = ''
  }
}

function spat() {
  router.push({ name: 'vysledky' })
}

onMounted(() => {
  results.nacitajDetail(props.id)
  if (zapis.value) {
    hodnotenie.value = zapis.value.hodnotenie
    hracZapasu.value = zapis.value.hracZapasu
    poznamka.value = zapis.value.poznamka
  }
})
</script>

<template>
  <div class="game">
    <button class="btn spat" @click="spat()">Späť na výsledky</button>

    <InfoMessage v-if="results.nacitava" text="Načítavam..." />
    <InfoMessage v-else-if="results.chyba" :text="results.chyba" chyba />

    <div v-else-if="zapas">
      <div class="tabula">
        <div class="tim">
          <TeamBadge :skratka="zapas.hostia.skratka" :farba="zapas.hostia.farba" velky />
          <p>{{ zapas.hostia.nazov }}</p>
        </div>
        <div class="stred">
          <p v-if="zapas.zacal" class="skore">{{ zapas.hostia.skore }} : {{ zapas.domaci.skore }}</p>
          <p v-else class="skore">vs</p>
          <p>{{ zapas.stav }}</p>
        </div>
        <div class="tim">
          <TeamBadge :skratka="zapas.domaci.skratka" :farba="zapas.domaci.farba" velky />
          <p>{{ zapas.domaci.nazov }}</p>
        </div>
      </div>
      <p class="miesto">{{ cas }}<span v-if="zapas.hala">, {{ zapas.hala }}</span></p>

      <div v-if="zapas.zacal">
        <h2>Skóre po štvrtinách</h2>
        <QuarterTable :hostia="zapas.hostia" :domaci="zapas.domaci" />
      </div>

      <div v-if="zapas.skoncil" class="form">
        <h2 v-if="zapis">Upraviť zápis v denníku</h2>
        <h2 v-else>Zapísať do denníka</h2>

        <label>Hodnotenie</label>
        <StarRating :hodnota="hodnotenie" upravitelne @zmena="nastavHodnotenie" />

        <label>Hráč zápasu</label>
        <select v-model="hracZapasu" class="input">
          <option value="">nevybraný</option>
          <optgroup :label="zapas.hostia.nazov">
            <option v-for="hrac in zapas.hostia.hraci" :key="hrac.meno" :value="hrac.meno">
              {{ hrac.meno }} ({{ hrac.body }} b.)
            </option>
          </optgroup>
          <optgroup :label="zapas.domaci.nazov">
            <option v-for="hrac in zapas.domaci.hraci" :key="hrac.meno" :value="hrac.meno">
              {{ hrac.meno }} ({{ hrac.body }} b.)
            </option>
          </optgroup>
        </select>

        <label>Poznámka</label>
        <textarea v-model="poznamka" rows="3" class="input"></textarea>

        <button class="btn" :disabled="hodnotenie === 0" @click="uloz()">Uložiť do denníka</button>
        <button v-if="zapis" class="btn cervene" @click="vymaz()">Vymazať z denníka</button>
      </div>
      <InfoMessage v-else text="Zápas ešte neskončil, do denníka sa dá zapísať až po skončení." />

      <div v-if="zapas.zacal">
        <h2>Štatistiky hráčov</h2>
        <PlayerTable :tim="zapas.hostia" />
        <PlayerTable :tim="zapas.domaci" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.spat {
  margin-bottom: 20px;
}

.tabula {
  display: flex;
  justify-content: space-around;
  align-items: center;
  background: white;
  border-radius: 4px;
  box-shadow: 0 0 5px 0 rgba(0, 0, 0, 0.2);
  padding: 20px;
  text-align: center;
}

.skore {
  font-size: 2.5rem;
  font-weight: bold;
}

.miesto {
  text-align: center;
  color: #888;
  margin-top: 10px;
}

.form {
  display: flex;
  flex-direction: column;
  max-width: 400px;
}

.form label {
  margin-top: 10px;
}

.form .btn {
  margin-top: 15px;
}

.cervene {
  background-color: #c0392b;
}

@media (max-width: 600px) {
  .skore {
    font-size: 1.6rem;
  }
}
</style>

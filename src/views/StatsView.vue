<script setup>
import { RouterLink } from 'vue-router'
import { useDiaryStore } from '../stores/diary'
import StatBox from '../components/StatBox.vue'
import GameCard from '../components/GameCard.vue'
import TeamBadge from '../components/TeamBadge.vue'
import InfoMessage from '../components/InfoMessage.vue'

const diary = useDiaryStore()
</script>

<template>
  <div class="stats">
    <h1>Štatistiky</h1>

    <div v-if="diary.pocetZapasov > 0">
      <div class="boxy">
        <StatBox nazov="Pozreté zápasy" :hodnota="diary.pocetZapasov" />
        <StatBox nazov="Priemerné hodnotenie" :hodnota="diary.priemerneHodnotenie" />
        <StatBox nazov="Priemerne bodov v zápase" :hodnota="diary.priemerBodov" />
        <StatBox
          v-if="diary.najcastejsiHrac"
          nazov="Najčastejší hráč zápasu"
          :hodnota="diary.najcastejsiHrac.meno"
          :popis="diary.najcastejsiHrac.pocet + 'x'"
        />
        <StatBox
          v-if="diary.najlepsiVykon"
          nazov="Najviac bodov"
          :hodnota="diary.najlepsiVykon.body"
          :popis="diary.najlepsiVykon.meno + ' (' + diary.najlepsiVykon.tim + ')'"
        />
      </div>

      <h2>Najlepšie hodnotený zápas</h2>
      <div class="karty">
        <RouterLink :to="{ name: 'zapas', params: { id: diary.najlepsiZapis.id } }">
          <GameCard :zapas="diary.najlepsiZapis.zapas" :hodnotenie="diary.najlepsiZapis.hodnotenie" />
        </RouterLink>
      </div>

      <h2>Tímy</h2>
      <div class="tabulka">
        <table>
          <tr>
            <th class="vlavo">Tím</th>
            <th>Zápasy</th>
            <th>Výhry</th>
            <th>Prehry</th>
          </tr>
          <tr v-for="tim in diary.videneTimy" :key="tim.skratka">
            <td class="vlavo"><TeamBadge :skratka="tim.skratka" :farba="tim.farba" /> {{ tim.nazov }}</td>
            <td>{{ tim.pocet }}</td>
            <td>{{ tim.vyhry }}</td>
            <td>{{ tim.pocet - tim.vyhry }}</td>
          </tr>
        </table>
      </div>
    </div>

    <InfoMessage v-else text="Štatistiky sa zobrazia, keď bude v denníku aspoň jeden zápas." />
  </div>
</template>

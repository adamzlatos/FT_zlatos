<script setup>
import TeamBadge from './TeamBadge.vue'

defineProps({
  hostia: { type: Object, required: true },
  domaci: { type: Object, required: true },
})

function nazovObdobia(cislo) {
  return cislo <= 4 ? cislo + '.' : 'OT' + (cislo - 4)
}
</script>

<template>
  <div class="tabulka">
    <table>
      <tr>
        <th class="vlavo">Tím</th>
        <th v-for="n in hostia.stvrtiny.length" :key="n">{{ nazovObdobia(n) }}</th>
        <th>Spolu</th>
      </tr>
      <tr>
        <td class="vlavo"><TeamBadge :skratka="hostia.skratka" :farba="hostia.farba" /> {{ hostia.nazov }}</td>
        <td v-for="(body, index) in hostia.stvrtiny" :key="index">{{ body }}</td>
        <th>{{ hostia.skore }}</th>
      </tr>
      <tr>
        <td class="vlavo"><TeamBadge :skratka="domaci.skratka" :farba="domaci.farba" /> {{ domaci.nazov }}</td>
        <td v-for="(body, index) in domaci.stvrtiny" :key="index">{{ body }}</td>
        <th>{{ domaci.skore }}</th>
      </tr>
    </table>
  </div>
</template>

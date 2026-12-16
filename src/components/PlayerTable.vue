<script setup>
import { computed } from 'vue'
import TeamBadge from './TeamBadge.vue'

const props = defineProps({
  tim: { type: Object, required: true },
})

const najviacBodov = computed(() => {
  let najviac = 0
  for (const hrac of props.tim.hraci) {
    if (hrac.body > najviac) najviac = hrac.body
  }
  return najviac
})
</script>

<template>
  <div class="hraci">
    <h3><TeamBadge :skratka="tim.skratka" :farba="tim.farba" /> {{ tim.nazov }}</h3>
    <div class="tabulka">
      <table>
        <tr>
          <th class="vlavo">Hráč</th>
          <th>MIN</th>
          <th>PTS</th>
          <th>REB</th>
          <th>AST</th>
          <th>FG</th>
          <th>3PT</th>
          <th>+/-</th>
        </tr>
        <tr v-for="hrac in tim.hraci" :key="hrac.meno" :class="hrac.body === najviacBodov && najviacBodov > 0 ? 'najlepsi' : ''">
          <td class="vlavo">{{ hrac.meno }}</td>
          <td>{{ hrac.minuty }}</td>
          <td><b>{{ hrac.body }}</b></td>
          <td>{{ hrac.doskoky }}</td>
          <td>{{ hrac.asistencie }}</td>
          <td>{{ hrac.strelba }}</td>
          <td>{{ hrac.trojky }}</td>
          <td>{{ hrac.plusMinus }}</td>
        </tr>
      </table>
    </div>
  </div>
</template>

<style scoped>
.hraci {
  margin-bottom: 30px;
}

h3 {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.najlepsi {
  background: #fdebd0;
}
</style>

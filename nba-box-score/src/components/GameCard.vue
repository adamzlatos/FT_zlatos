<script setup>
import { computed } from 'vue'
import TeamBadge from './TeamBadge.vue'
import StarRating from './StarRating.vue'

const props = defineProps({
  zapas: { type: Object, required: true },
  hodnotenie: { type: Number, default: 0 },
})

const cas = computed(() => {
  const datum = new Date(props.zapas.datum)
  let minuty = datum.getMinutes()
  if (minuty < 10) minuty = '0' + minuty
  return datum.toLocaleDateString('sk-SK') + ' ' + datum.getHours() + ':' + minuty
})
</script>

<template>
  <div class="card">
    <div class="team" :class="zapas.hostia.vyhral ? 'winner' : ''">
      <TeamBadge :skratka="zapas.hostia.skratka" :farba="zapas.hostia.farba" />
      <span class="name">{{ zapas.hostia.nazov }}</span>
      <span v-if="zapas.zacal" class="score">{{ zapas.hostia.skore }}</span>
    </div>
    <div class="team" :class="zapas.domaci.vyhral ? 'winner' : ''">
      <TeamBadge :skratka="zapas.domaci.skratka" :farba="zapas.domaci.farba" />
      <span class="name">{{ zapas.domaci.nazov }}</span>
      <span v-if="zapas.zacal" class="score">{{ zapas.domaci.skore }}</span>
    </div>
    <div class="info">
      {{ zapas.stav }}, {{ cas }}
      <StarRating v-if="hodnotenie > 0" :hodnota="hodnotenie" />
    </div>
  </div>
</template>

<style scoped>
.card {
  background: white;
  border-radius: 4px;
  box-shadow: 0 0 5px 0 rgba(0, 0, 0, 0.2);
  padding: 15px;
  transition: 0.2s ease transform;
}

.card:hover {
  transform: scale(1.03);
}

.team {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
  color: #888;
}

.winner {
  color: #2c3e50;
}

.name {
  flex: 1;
}

.score {
  font-size: 1.4rem;
}

.info {
  display: flex;
  justify-content: space-between;
  border-top: 1px solid #ddd;
  padding-top: 8px;
  font-size: 0.9rem;
  font-weight: normal;
  color: #888;
}
</style>

<script setup>
const props = defineProps({
  hodnota: { type: Number, required: true },
  upravitelne: { type: Boolean, default: false },
})

const emit = defineEmits(['zmena'])

function klik(cislo) {
  if (props.upravitelne) {
    emit('zmena', cislo)
  }
}
</script>

<template>
  <div class="hviezdy" :class="upravitelne ? 'klikatelne' : ''">
    <span v-for="n in 5" :key="n" :class="n <= hodnota ? 'plna' : ''" @click="klik(n)">★</span>
  </div>
</template>

<style scoped>
.hviezdy {
  display: inline-block;
  color: #ccc;
}

.plna {
  color: #f5a623;
}

.klikatelne span {
  font-size: 2rem;
  cursor: pointer;
}
</style>

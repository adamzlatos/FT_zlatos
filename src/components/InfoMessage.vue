<script setup>
defineProps({
  text: { type: String, required: true },
  chyba: { type: Boolean, default: false },
})
</script>

<template>
  <p class="sprava" :class="chyba ? 'chyba' : ''">{{ text }}</p>
</template>

<style scoped>
.sprava {
  background: white;
  border: 1px solid #d4d4d4;
  border-radius: 4px;
  padding: 20px;
  text-align: center;
  color: #888;
}

.chyba {
  border-color: #c0392b;
  color: #c0392b;
}
</style>

<script setup>
defineProps({
  nazov: { type: String, required: true },
  hodnota: { type: [String, Number], required: true },
  popis: { type: String, default: '' },
})
</script>

<template>
  <div class="box">
    <p>{{ nazov }}</p>
    <h3>{{ hodnota }}</h3>
    <p v-if="popis" class="popis">{{ popis }}</p>
  </div>
</template>

<style scoped>
.box {
  background: white;
  border-radius: 4px;
  box-shadow: 0 0 5px 0 rgba(0, 0, 0, 0.2);
  padding: 15px;
}

h3 {
  font-size: 1.6rem;
  margin: 5px 0;
}

.popis {
  color: #888;
  font-size: 0.9rem;
}
</style>

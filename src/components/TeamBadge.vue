<script setup>
defineProps({
  skratka: { type: String, required: true },
  farba: { type: String, required: true },
  velky: { type: Boolean, default: false },
})
</script>

<template>
  <span class="badge" :class="velky ? 'velky' : ''" :style="{ backgroundColor: farba }">{{ skratka }}</span>
</template>

<style scoped>
.badge {
  display: inline-block;
  width: 40px;
  height: 40px;
  line-height: 40px;
  border-radius: 50%;
  text-align: center;
  color: white;
  font-size: 0.75rem;
  font-weight: bold;
  flex-shrink: 0;
}

.velky {
  width: 70px;
  height: 70px;
  line-height: 70px;
  font-size: 1.1rem;
}
</style>

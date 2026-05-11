<template>
  <div class="advisor-avatar" :class="size === 'sm' ? 'is-sm' : ''"></div>
</template>

<script setup>
defineProps({ size: { type: String, default: 'md' } });
</script>

<style scoped>
.advisor-avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: linear-gradient(135deg, #fce7f3 0%, #fbcfe8 50%, #f9a8d4 100%);
  flex-shrink: 0;
  position: relative;
  overflow: hidden;
}
.advisor-avatar::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 50% 38%, #5b3a29 0 12%, transparent 12.5%),
    radial-gradient(ellipse 40% 30% at 50% 70%, #fde7d3 0 60%, transparent 60%);
}
.advisor-avatar.is-sm {
  width: 36px;
  height: 36px;
  border-radius: 12px;
}
</style>

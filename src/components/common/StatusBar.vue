<template>
  <div class="status-bar">
    <span>{{ time }}</span>
    <span class="right">
      <span class="signal-bars"><span></span><span></span><span></span><span></span></span>
      <span style="font-size:10px; font-weight:700; margin-left:2px;">5G</span>
      <span class="battery"><span class="battery-fill"></span></span>
    </span>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const time = ref('9:41');
let timer;

function update() {
  const d = new Date();
  time.value = `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
}

onMounted(() => {
  update();
  timer = setInterval(update, 60000);
});
onUnmounted(() => clearInterval(timer));
</script>

<style scoped>
.status-bar {
  height: 44px;
  padding: 14px 28px 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-title);
  flex-shrink: 0;
  z-index: 50;
}
.right { display: flex; gap: 5px; align-items: center; font-size: 12px; }
.signal-bars { display: inline-flex; gap: 2px; align-items: flex-end; }
.signal-bars span { width: 3px; background: currentColor; border-radius: 1px; }
.signal-bars span:nth-child(1) { height: 4px; }
.signal-bars span:nth-child(2) { height: 6px; }
.signal-bars span:nth-child(3) { height: 8px; }
.signal-bars span:nth-child(4) { height: 10px; }
.battery {
  display: inline-flex; align-items: center; gap: 2px;
  border: 1.5px solid currentColor; border-radius: 4px;
  padding: 1px 2px; height: 12px; position: relative; margin-left: 4px;
}
.battery::after {
  content: ''; position: absolute; right: -3px; top: 3px;
  width: 2px; height: 4px; background: currentColor; border-radius: 0 1px 1px 0;
}
.battery-fill { height: 6px; width: 18px; background: currentColor; border-radius: 1px; }
</style>

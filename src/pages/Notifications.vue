<template>
  <div class="page-container">
    <div class="nav-header">
      <button class="nav-back" @click="$router.back()"><AppIcon name="back" :size="22" /></button>
      <div class="nav-title">通知</div>
      <div class="nav-spacer"></div>
    </div>
    <div class="page-scroll" style="padding-top:8px;">
      <div v-for="n in list" :key="n.id" class="card" style="margin-bottom:10px; cursor:pointer;" @click="onClick(n)">
        <div style="display:flex; gap:12px; align-items:flex-start;">
          <div class="n-icon" :style="{ background: n.color }">
            <AppIcon :name="n.icon" :size="18" />
          </div>
          <div style="flex:1;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start;">
              <div style="font-size:15px; font-weight:600; color:var(--color-text-title);">{{ n.title }}</div>
              <span v-if="n.unread" class="red-dot" style="margin-top:6px;"></span>
            </div>
            <div class="text-secondary" style="margin-top:4px;">{{ n.content }}</div>
            <div class="text-caption" style="margin-top:6px;">{{ n.time }}</div>
          </div>
        </div>
      </div>
    </div>
    <TabBar />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import AppIcon from '../components/common/AppIcon.vue';
import TabBar from '../components/common/TabBar.vue';
import { notifications } from '../utils/mockData';

const router = useRouter();
const list = ref(notifications.map(n => ({ ...n })));

function onClick(n) {
  n.unread = false;
  router.push(n.route);
}
</script>

<style scoped>
.n-icon {
  width: 36px; height: 36px; border-radius: 12px;
  color: #fff;
  display: grid; place-items: center; flex-shrink: 0;
}
</style>

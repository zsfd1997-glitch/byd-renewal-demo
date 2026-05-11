<template>
  <div class="tab-bar">
    <div class="tab-item" @click="alertSoon">
      <div class="tab-icon"><AppIcon name="tab_community" :size="24" /></div>
      <div class="tab-label">社区</div>
    </div>
    <div class="tab-item" @click="alertSoon">
      <div class="tab-icon"><AppIcon name="tab_mall" :size="24" /></div>
      <div class="tab-label">商城</div>
    </div>
    <div class="tab-item" @click="alertSoon">
      <div class="tab-icon"><AppIcon name="tab_buy_car" :size="24" /></div>
      <div class="tab-label">购车</div>
    </div>
    <div class="tab-item" :class="{ 'tab-active': isService }" @click="$router.push('/home')">
      <div class="tab-icon"><AppIcon name="tab_service" :size="24" /></div>
      <div class="tab-label">服务</div>
    </div>
    <div class="tab-item" :class="{ 'tab-active': $route.path === '/notifications' }" @click="$router.push('/notifications')">
      <div class="tab-icon"><AppIcon name="tab_me" :size="24" /></div>
      <div class="tab-label">我的</div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import AppIcon from './AppIcon.vue';

const route = useRoute();
const serviceRoutes = ['/home', '/upload', '/benefits', '/knowledge', '/group'];
const isService = computed(() => serviceRoutes.includes(route.path));
const alertSoon = () => alert('其他模块 demo 略');
</script>

<style scoped>
.tab-bar {
  height: 80px;
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  display: flex;
  justify-content: space-around;
  align-items: center;
  border-top: 1px solid var(--color-border);
  flex-shrink: 0;
  padding-bottom: 20px;
}
.tab-item {
  flex: 1;
  text-align: center;
  cursor: pointer;
  color: var(--color-text-secondary);
  transition: opacity 0.15s;
}
.tab-item:active { opacity: 0.6; }
.tab-icon {
  width: 26px;
  height: 26px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
}
.tab-label {
  font-size: 10px;
  margin-top: 2px;
  font-weight: 500;
}
.tab-active { color: var(--color-text-title); }
.tab-active .tab-label { font-weight: 700; }
</style>

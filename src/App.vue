<template>
  <div class="app-shell">
    <!-- 桌面端三列布局 / 移动端单列 -->
    <div class="app-layout">
      <DevPanel side="left" />

      <!-- 手机模拟器 -->
      <div class="phone-device">
        <div class="phone-screen">
          <div class="notch"></div>
          <StatusBar />
          <router-view v-slot="{ Component, route }">
            <transition name="page-fade" mode="out-in">
              <component :is="Component" :key="route.path" />
            </transition>
          </router-view>
        </div>
      </div>

      <DevPanel side="right" />
    </div>
  </div>
</template>

<script setup>
import StatusBar from './components/common/StatusBar.vue';
import DevPanel from './components/DevPanel.vue';
</script>

<style scoped>
.app-shell {
  min-height: 100vh;
  background: linear-gradient(135deg, #1a1f2e 0%, #2d3748 100%);
}
.app-layout {
  display: flex;
  min-height: 100vh;
  align-items: center;
  justify-content: center;
  padding: 24px;
  gap: 24px;
}
.phone-device {
  width: 390px;
  height: 820px;
  background: #1a1a1a;
  border-radius: 54px;
  padding: 11px;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.5);
  position: relative;
  flex-shrink: 0;
}
.phone-screen {
  background: var(--color-bg-base);
  border-radius: 44px;
  overflow: hidden;
  height: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
}
.notch {
  position: absolute;
  top: 11px;
  left: 50%;
  transform: translateX(-50%);
  width: 110px;
  height: 28px;
  background: #1a1a1a;
  border-radius: 0 0 18px 18px;
  z-index: 100;
}
.page-fade-enter-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}
.page-fade-leave-active {
  transition: opacity 0.12s ease;
  position: absolute;
  width: 100%;
}
.page-fade-enter-from {
  opacity: 0;
  transform: translateX(12px);
}
.page-fade-leave-to {
  opacity: 0;
}
@media (max-width: 1100px) {
  .app-layout {
    flex-direction: column;
    padding: 16px;
    gap: 16px;
  }
}
</style>

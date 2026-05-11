<template>
  <div class="splash">
    <div class="logo-block">
      <div class="logo-icon">🚙</div>
      <div class="splash-logo">BYD</div>
      <div class="splash-sub">续保服务 · 高保真 Demo v5.2</div>
    </div>

    <div class="enter-block">
      <button class="splash-btn" @click="enter">进入 APP</button>
      <div class="splash-tip">点击进入或在左侧切换场景</div>
    </div>

    <div class="splash-footer">不出单 · 不比价 · 不背刺店端 · 引流管家群</div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
const router = useRouter();
function enter() {
  router.push('/login');
}
</script>

<style scoped>
.splash {
  height: 100%;
  background: linear-gradient(180deg, #191c23 0%, #2d3748 100%);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-direction: column;
  padding: 80px 24px 40px;
}
.logo-block { text-align: center; margin-top: 60px; }
.logo-icon { font-size: 72px; margin-bottom: 24px; }
.splash-logo { font-size: 28px; font-weight: 800; letter-spacing: 0.1em; margin-bottom: 8px; }
.splash-sub { font-size: 13px; opacity: 0.6; }
.enter-block { text-align: center; }
.splash-btn {
  background: #fff;
  color: #191c23;
  border: none;
  padding: 14px 64px;
  border-radius: 14px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
}
.splash-btn:active { opacity: 0.85; }
.splash-tip { margin-top: 16px; font-size: 12px; opacity: 0.4; }
.splash-footer { font-size: 11px; opacity: 0.3; letter-spacing: 0.05em; }
</style>

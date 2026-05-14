<template>
  <div class="page-container">
    <div class="nav-header">
      <button class="nav-back" @click="$router.back()"><AppIcon name="back" :size="22" /></button>
      <div class="nav-title">店端权益清单</div>
      <div class="nav-spacer"></div>
    </div>
    <div class="hero">
      <div class="hero-label">本店续保即享权益</div>
      <div class="hero-amount">¥1,250</div>
      <div class="hero-sub">价值远超续保保费</div>
    </div>
    <div class="page-scroll" style="padding-top:16px;">
      <div v-for="b in benefits" :key="b.name" class="card" style="margin-bottom:10px;">
        <div style="display:flex; gap:12px; align-items:flex-start;">
          <div class="b-icon">
            <AppIcon :name="b.icon" :size="18" />
          </div>
          <div style="flex:1;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start;">
              <div>
                <div style="font-size:15px; font-weight:600; color:var(--color-text-title);">{{ b.name }}</div>
                <div class="text-caption" style="margin-top:2px;">{{ b.desc }}</div>
              </div>
              <div class="b-value">{{ b.value }}</div>
            </div>
            <div class="text-caption" style="margin-top:6px;">{{ b.condition }}</div>
          </div>
        </div>
      </div>
      <div class="hint hint-warn" style="margin-top:14px;">
        权益由本店赠送，续保完成后自动激活，到店出示即可领取
      </div>
    </div>
  </div>
</template>

<script setup>
import AppIcon from '../components/common/AppIcon.vue';
import { benefits } from '../utils/mockData';
</script>

<style scoped>
.hero {
  background: var(--color-button-primary); color: #fff;
  padding: 24px 20px;
}
.hero-label { font-size: 13px; opacity: 0.6; }
.hero-amount { font-size: 32px; font-weight: 800; letter-spacing: -0.02em; margin-top: 6px; }
.hero-sub { font-size: 13px; opacity: 0.7; margin-top: 4px; }

.b-icon {
  width: 36px; height: 36px; border-radius: 12px;
  background: var(--color-bg-muted); color: var(--color-text-title);
  display: grid; place-items: center; flex-shrink: 0;
}
.b-value {
  color: var(--color-danger); font-weight: 700;
  font-size: 14px; flex-shrink: 0;
}
</style>

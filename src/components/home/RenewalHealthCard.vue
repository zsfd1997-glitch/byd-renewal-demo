<template>
  <div class="renewal-health" @click="$emit('click')">
    <div class="renewal-health-header">
      <div class="renewal-health-title">
        续保健康度
        <span class="pill" :class="s.healthTagClass">{{ s.healthTag }}</span>
      </div>
      <div class="renewal-health-link">
        <span v-if="s.uploaded">上传新保单</span>
        <span v-else>什么是续保？</span>
      </div>
    </div>

    <div class="renewal-health-body">
      <template v-if="s.uploaded">
        <div class="row">
          <span class="row-label">您的保单到期：</span>
          <span class="row-value">{{ s.expireDate }} <AppIcon name="chevron" :size="14" /></span>
        </div>
        <div class="row">
          <span class="row-label">{{ s.urgency === 'critical' ? '已脱保' : '建议提前续保，避免脱保' }}</span>
          <span class="row-value muted">{{ s.insurer }} · ¥{{ s.amount.toLocaleString() }}</span>
        </div>

        <div class="progress-pro">
          <div class="progress-pro-fill" :class="progressClass" :style="{ width: s.progress + '%' }"></div>
          <div class="progress-pro-thumb" :class="progressClass" :style="{ left: 'calc(' + s.progress + '% - 10px)' }"></div>
        </div>
        <div class="progress-status-row">
          <span></span>
          <span class="progress-status-text" :class="statusClass">{{ s.progressLabel }}</span>
        </div>
      </template>
      <template v-else>
        <div style="padding: 8px 0 4px;">
          <div style="font-size:14px; color:var(--color-text-body); line-height:1.7;">
            您的车辆即将续保，<br>上传保单解锁完整服务
          </div>
        </div>
      </template>
    </div>

    <div class="renewal-health-footer">
      <span class="renewal-footer-text">{{ s.uploaded ? '一键沿用上年方案' : '不会向第三方共享' }}</span>
      <button class="btn-primary" @click.stop="$emit('action')">
        {{ s.uploaded ? (s.urgency === 'high' || s.urgency === 'critical' ? '立即处理' : '查看详情') : '上传保单' }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import AppIcon from '../common/AppIcon.vue';

const props = defineProps({ s: Object });
defineEmits(['click', 'action']);

const progressClass = computed(() => {
  if (props.s.urgency === 'high' || props.s.urgency === 'critical') return 'is-danger';
  if (props.s.urgency === 'low') return 'is-mute';
  return '';
});
const statusClass = computed(() => {
  if (props.s.urgency === 'high' || props.s.urgency === 'critical') return 'is-danger';
  if (props.s.urgency === 'mid') return 'is-warn';
  return '';
});
</script>

<style scoped>
.renewal-health {
  background: #fff;
  border-radius: 20px;
  border: 1px solid var(--color-border);
  margin-top: 12px;
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  cursor: pointer;
}
.renewal-health-header {
  display: flex; justify-content: space-between; align-items: center;
  padding: 16px 18px 0;
}
.renewal-health-title {
  display: flex; align-items: center; gap: 10px;
  font-size: 17px; font-weight: 700;
  color: var(--color-text-title); letter-spacing: -0.01em;
}
.renewal-health-link { font-size: 12px; color: var(--color-text-secondary); }
.renewal-health-body { padding: 12px 18px 0; }
.row {
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: 6px;
}
.row-label { font-size: 14px; color: var(--color-text-body); }
.row-value {
  font-size: 14px; color: var(--color-text-title); font-weight: 600;
  display: inline-flex; align-items: center; gap: 4px;
}
.row-value.muted { color: var(--color-text-secondary); font-weight: 500; }

.progress-pro {
  height: 8px; border-radius: 4px;
  background: var(--color-bg-muted);
  margin: 14px 0 6px; position: relative;
}
.progress-pro-fill {
  height: 100%; border-radius: 4px;
  background: linear-gradient(90deg, #fbbf24 0%, #f5a623 100%);
  position: relative;
  transition: width 0.4s ease;
}
.progress-pro-fill.is-danger {
  background: linear-gradient(90deg, #f87171 0%, #d92d20 100%);
}
.progress-pro-fill.is-mute {
  background: linear-gradient(90deg, #cbd5e1 0%, #94a3b8 100%);
}
.progress-pro-thumb {
  position: absolute; top: -6px;
  width: 20px; height: 20px;
  background: #fff; border-radius: 50%;
  box-shadow: 0 1px 4px rgba(0,0,0,0.2);
  border: 2px solid var(--color-accent);
}
.progress-pro-thumb.is-danger { border-color: var(--color-danger); }
.progress-pro-thumb.is-mute { border-color: #94a3b8; }

.progress-status-row {
  display: flex; justify-content: space-between; align-items: center;
  padding-top: 4px;
}
.progress-status-text { font-size: 12px; color: var(--color-text-secondary); }
.progress-status-text.is-warn { color: var(--color-accent-strong); font-weight: 600; }
.progress-status-text.is-danger { color: var(--color-danger); font-weight: 600; }

.renewal-health-footer {
  display: flex; justify-content: space-between; align-items: center;
  padding: 14px 18px 16px;
  border-top: 1px solid var(--color-border); margin-top: 12px;
}
.renewal-footer-text { font-size: 12px; color: var(--color-text-secondary); }
</style>

<template>
  <div class="page-container">
    <!-- 顶部"服务"大标题 -->
    <div class="home-header">
      <div class="home-title">服务</div>
      <div class="home-bell" @click="$router.push('/notifications')">
        <AppIcon name="bell" :size="22" />
        <span class="red-dot pulse-dot" style="position:absolute; top:0; right:0;"></span>
      </div>
    </div>

    <div class="page-scroll">
      <!-- 车辆卡片 -->
      <div class="vehicle-card" @click="showSheet = true">
        <span class="brand-badge" :class="'brand-' + currentVehicle.brand">{{ currentVehicle.brandLabel }}</span>
        <div class="vehicle-info">
          <div class="vehicle-line1">
            <span class="vehicle-model">{{ currentVehicle.model }}</span>
            <span class="vehicle-count">{{ vehicleStore.vehicles.length }}辆 <AppIcon name="chevron" :size="10" /></span>
          </div>
          <div class="vehicle-plate">车牌号：{{ currentVehicle.plate }}</div>
        </div>
        <div class="vehicle-silhouette"><VehicleSilhouette /></div>
      </div>

      <!-- 续保健康卡 -->
      <RenewalHealthCard :s="s" @click="goRenewal" @action="onMainAction" />

      <!-- 续保小知识 -->
      <div class="knowledge-block">
        <div class="block-title">续保小知识</div>
        <div class="tip">
          <AppIcon name="warn" :size="18" /> 脱保 = 安全隐患
        </div>
        <div class="tip-text">
          脱保后 NCD 系数清零，下年保费可能多出 1000+ 元；交强险脱保上路被查 = 罚保费 2 倍。
        </div>
        <div class="divider"></div>
        <div class="sub-title">本店续保优势</div>
        <div class="tip-text">
          5 大权益自动激活 · 出险绿色通道 · 顾问 1V1 服务 · 维修代办，长期省心。
        </div>
      </div>

      <!-- 续保管家 banner -->
      <div class="advisor-banner" @click="$router.push('/group')">
        <div style="display:flex; align-items:center; flex:1;">
          <span class="advisor-banner-icon">续保</span>
          <span class="advisor-banner-text">一键拉群咨询</span>
        </div>
        <div class="advisor-banner-plus"><AppIcon name="plus" :size="18" /></div>
      </div>

      <!-- 续保小管家 -->
      <div class="butler-section">
        <div class="section-title-row">
          <div class="section-title">续保小管家</div>
          <div class="section-link" @click="$router.push('/group')">一键咨询 <AppIcon name="chevron" :size="12" /></div>
        </div>
        <div class="butler-card" @click="$router.push('/group')">
          <AdvisorAvatar />
          <div class="butler-info">
            <div class="butler-name">续保事，找张师傅</div>
            <div class="butler-tagline">金牌续保顾问 · 1V1 在线服务</div>
            <div class="butler-meta">工龄 8 年 · 已服务 1238 位车主</div>
          </div>
          <AppIcon name="chevron" :size="16" />
        </div>
      </div>

      <!-- 权益清单 -->
      <div v-if="s.uploaded && s.urgency !== 'low'" class="butler-section">
        <div class="section-title-row">
          <div class="section-title">本店续保权益</div>
          <div class="section-link" @click="$router.push('/benefits')">查看全部 <AppIcon name="chevron" :size="12" /></div>
        </div>
        <div class="benefits-card">
          <div class="benefit-row">
            <span><AppIcon name="wash" :size="16" /> 5 次免费洗车</span>
            <span class="value">¥150</span>
          </div>
          <div class="benefit-row">
            <span><AppIcon name="wrench" :size="16" /> 1 次免费保养</span>
            <span class="value">¥500</span>
          </div>
          <div class="benefit-row">
            <span><AppIcon name="car" :size="16" /> 30 天代步车</span>
            <span class="value">¥600</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 选车抽屉 -->
    <div v-if="showSheet" class="modal-mask" @click="showSheet = false">
      <div class="modal-content" @click.stop>
        <div class="modal-handle"></div>
        <div class="modal-header">
          <span class="modal-cancel" @click="showSheet = false">取消</span>
          <span class="modal-title">选择车辆</span>
          <span style="min-width:30px;"></span>
        </div>
        <div class="picker-section-label">认证车辆</div>
        <div
          v-for="v in vehicleStore.vehicles"
          :key="v.vin"
          class="picker-vehicle"
          :class="{ 'is-selected': v.vin === vehicleStore.activeVin }"
          @click="onPick(v)"
        >
          <span class="brand-badge" :class="'brand-' + v.brand">{{ v.brandLabel }}</span>
          <div class="picker-vehicle-img"><VehicleSilhouette /></div>
          <div class="picker-vehicle-info">
            <div class="picker-vehicle-name">{{ v.model }}</div>
            <div class="picker-vehicle-plate">{{ v.plate }}</div>
            <div class="picker-vehicle-vin">车架号后6位：{{ v.vin }}</div>
          </div>
          <div v-if="v.vin === vehicleStore.activeVin" class="picker-check">
            <AppIcon name="check" :size="22" />
          </div>
        </div>
      </div>
    </div>

    <TabBar />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import AppIcon from '../components/common/AppIcon.vue';
import TabBar from '../components/common/TabBar.vue';
import VehicleSilhouette from '../components/common/VehicleSilhouette.vue';
import AdvisorAvatar from '../components/common/AdvisorAvatar.vue';
import RenewalHealthCard from '../components/home/RenewalHealthCard.vue';
import { useSceneStore } from '../stores/scene';
import { useVehicleStore } from '../stores/vehicle';

const router = useRouter();
const sceneStore = useSceneStore();
const vehicleStore = useVehicleStore();
const s = computed(() => sceneStore.current);
const currentVehicle = computed(() => vehicleStore.current);
const showSheet = ref(false);

function onPick(v) {
  vehicleStore.switchVehicle(v.vin);
  showSheet.value = false;
}

function onMainAction() {
  if (!s.value.uploaded) router.push('/upload');
  else router.push('/group');
}
function goRenewal() {
  if (!s.value.uploaded) router.push('/upload');
  else router.push('/group');
}
</script>

<style scoped>
.home-header {
  display: flex; justify-content: space-between; align-items: center;
  padding: 4px 20px 12px;
}
.home-title { font-size: 22px; font-weight: 800; color: var(--color-text-title); letter-spacing: -0.02em; }
.home-bell {
  color: var(--color-text-title); cursor: pointer; position: relative;
  width: 32px; height: 32px; display: grid; place-items: center;
}

.vehicle-card {
  background: #fff; border-radius: 20px;
  padding: 18px 20px;
  display: flex; justify-content: space-between; align-items: center;
  position: relative; overflow: hidden;
  border: 1px solid var(--color-border);
  cursor: pointer;
}
.vehicle-card:active { background: #fafafa; }
.vehicle-info { flex: 1; z-index: 2; }
.vehicle-line1 { display: flex; align-items: center; gap: 8px; }
.vehicle-model { font-size: 22px; font-weight: 800; color: var(--color-text-title); letter-spacing: -0.02em; }
.vehicle-count {
  background: var(--color-bg-muted); color: var(--color-text-body);
  padding: 2px 8px; border-radius: 10px; font-size: 11px;
  display: inline-flex; align-items: center; gap: 2px;
}
.vehicle-plate { font-size: 13px; color: var(--color-text-secondary); margin-top: 8px; }
.vehicle-silhouette { width: 130px; height: 70px; flex-shrink: 0; }
.brand-badge {
  position: absolute; top: 0; right: 0; padding: 4px 12px;
  color: #fff; font-size: 11px; font-weight: 700;
  border-radius: 0 20px 0 12px; letter-spacing: 0.05em;
}
.brand-dynasty { background: var(--color-brand-dynasty); }
.brand-bao { background: var(--color-brand-bao); }
.brand-tengshi { background: var(--color-brand-tengshi); }

.knowledge-block {
  background: #fff; border-radius: 20px; padding: 16px 18px;
  border: 1px solid var(--color-border); margin-top: 12px;
  box-shadow: var(--shadow-sm);
}
.block-title {
  font-size: 17px; font-weight: 700; color: var(--color-text-title);
  margin-bottom: 12px; letter-spacing: -0.01em;
}
.tip {
  display: flex; align-items: center; gap: 8px;
  font-size: 14px; font-weight: 600; color: var(--color-text-title); margin-bottom: 6px;
}
.tip-text { font-size: 13px; line-height: 21px; color: var(--color-text-body); }
.divider { height: 1px; background: var(--color-border); margin: 14px 0; }
.sub-title { font-size: 14px; font-weight: 600; color: var(--color-text-title); margin-bottom: 6px; }

.advisor-banner {
  margin-top: 12px;
  background: linear-gradient(135deg, #1e3a8a 0%, #312e81 100%);
  color: #fff; border-radius: 20px;
  padding: 18px 20px;
  display: flex; justify-content: space-between; align-items: center;
  cursor: pointer; position: relative; overflow: hidden;
  box-shadow: 0 4px 14px rgba(30, 58, 138, 0.25);
}
.advisor-banner:active { opacity: 0.92; }
.advisor-banner::before {
  content: ''; position: absolute; right: -20px; bottom: -20px;
  width: 120px; height: 120px;
  background: radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%);
}
.advisor-banner-icon {
  font-size: 26px; font-weight: 800; letter-spacing: 0.05em;
  background: linear-gradient(135deg, #fff 0%, #cbd5e1 100%);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  background-clip: text;
}
.advisor-banner-text { font-size: 15px; font-weight: 600; margin-left: 14px; }
.advisor-banner-plus {
  width: 28px; height: 28px; border-radius: 50%;
  background: rgba(255,255,255,0.2);
  display: grid; place-items: center;
  color: #fff;
}

.butler-section { margin-top: 24px; }
.section-title-row {
  display: flex; justify-content: space-between; align-items: center;
  padding: 0 4px 12px;
}
.section-title { font-size: 17px; font-weight: 700; color: var(--color-text-title); letter-spacing: -0.01em; }
.section-link {
  color: var(--color-text-secondary); font-size: 13px;
  display: inline-flex; align-items: center; gap: 2px;
  cursor: pointer;
}
.butler-card {
  background: #fff; border: 1px solid var(--color-border);
  border-radius: 20px; padding: 14px 16px;
  display: flex; align-items: center; gap: 14px; cursor: pointer;
}
.butler-card:active { background: #fafafa; }
.butler-info { flex: 1; }
.butler-name { font-size: 15px; font-weight: 700; color: var(--color-text-title); }
.butler-tagline { font-size: 12px; color: var(--color-text-secondary); margin-top: 4px; }
.butler-meta { font-size: 11px; color: var(--color-accent-strong); margin-top: 4px; font-weight: 600; }

.benefits-card {
  background: #fff; border: 1px solid var(--color-border);
  border-radius: 20px; padding: 14px 16px;
}
.benefit-row {
  display: flex; justify-content: space-between; align-items: center;
  padding: 8px 0;
  font-size: 14px; color: var(--color-text-body);
}
.benefit-row + .benefit-row { border-top: 1px solid var(--color-border); }
.benefit-row .value { color: var(--color-danger); font-weight: 600; }

.modal-cancel { color: var(--color-text-secondary); font-size: 15px; cursor: pointer; }
.modal-title { font-size: 16px; font-weight: 700; color: var(--color-text-title); }
.picker-section-label { font-size: 13px; color: var(--color-text-secondary); margin: 8px 0 12px; }
.picker-vehicle {
  background: #fff; border: 1.5px solid var(--color-border);
  border-radius: 16px; padding: 16px; margin-bottom: 10px;
  display: flex; align-items: center; gap: 14px; cursor: pointer;
  position: relative; overflow: hidden;
}
.picker-vehicle.is-selected {
  background: #eef2ff; border-color: var(--color-link);
}
.picker-vehicle-img { width: 100px; height: 60px; flex-shrink: 0; }
.picker-vehicle-info { flex: 1; }
.picker-vehicle-name { font-size: 17px; font-weight: 700; color: var(--color-text-title); }
.picker-vehicle-plate { font-size: 13px; color: var(--color-text-secondary); margin-top: 6px; }
.picker-vehicle-vin { font-size: 12px; color: var(--color-text-secondary); margin-top: 2px; }
.picker-check { color: var(--color-link); flex-shrink: 0; }
</style>

<template>
  <div class="page-container">
    <div class="nav-header">
      <button class="nav-back" @click="onBack"><AppIcon name="back" :size="22" /></button>
      <div class="nav-title">保单上传</div>
      <div class="nav-spacer"></div>
    </div>

    <div class="stepper" style="margin: 0 16px;">
      <div v-for="(t, i) in steps" :key="i" class="step" :class="{ 'is-current': step === i + 1, 'is-done': step > i + 1 }">
        <div class="step-circle">{{ step > i + 1 ? '✓' : i + 1 }}</div>
        <div class="step-label">{{ t }}</div>
      </div>
    </div>

    <div class="page-scroll">
      <!-- 步骤 1 -->
      <div v-if="step === 1" style="padding:24px 0;">
        <div style="text-align:center; margin-bottom:24px;">
          <div style="font-size:48px; margin-bottom:12px;">📄</div>
          <div class="text-title">选择您的保单</div>
          <div class="text-secondary" style="margin-top:6px;">支持图片或 PDF · 仅 OCR 识别 不修改</div>
        </div>
        <div style="display:flex; gap:10px;">
          <div class="upload-tile" @click="step = 2">
            <div class="upload-tile-icon"><AppIcon name="camera" :size="32" /></div>
            <div class="upload-tile-label">拍照上传</div>
          </div>
          <div class="upload-tile" @click="step = 2">
            <div class="upload-tile-icon"><AppIcon name="folder" :size="32" /></div>
            <div class="upload-tile-label">从相册选</div>
          </div>
        </div>
        <div class="hint hint-warn" style="margin-top:24px;">
          <strong>合规说明</strong>：仅 OCR 自动识别，不开放自由填写——防止与店内数据冲突
        </div>
      </div>

      <!-- 步骤 2 -->
      <div v-if="step === 2" style="padding:8px 0;">
        <div style="text-align:center; margin-bottom:18px;">
          <div style="font-size:48px; margin-bottom:12px;">🤖</div>
          <div class="text-title">OCR 识别完成</div>
          <div class="text-secondary" style="margin-top:6px;">已自动提取保单关键信息</div>
        </div>
        <div class="card">
          <div class="info-row"><span class="label">终保日期</span><span class="value" style="color:var(--color-success);">2026-06-01</span></div>
          <div class="info-row"><span class="label">保险公司</span><span class="value" style="color:var(--color-success);">平安产险</span></div>
          <div class="info-row"><span class="label">车架号</span><span class="value" style="color:var(--color-success);">LGXC**888</span></div>
          <div class="info-row"><span class="label">上年保费</span><span class="value" style="color:var(--color-success);">¥4,106</span></div>
          <div class="info-row"><span class="label">险种</span><span class="value" style="color:var(--color-success);">商业 + 交强</span></div>
        </div>
        <button class="btn-primary is-block" style="margin-top:18px;" @click="step = 3">下一步：选择服务门店</button>
        <div class="text-caption" style="text-align:center; margin-top:10px;">实际 OCR 准确率待叶老师确认</div>
      </div>

      <!-- 步骤 3 -->
      <div v-if="step === 3" style="padding:8px 0;">
        <div style="text-align:center; margin-bottom:16px;">
          <div class="text-title">选择服务门店</div>
          <div class="text-secondary" style="margin-top:6px;">非必选 · 可跳过 · 后续可改</div>
        </div>
        <div
          v-for="(item, i) in stores"
          :key="i"
          class="store-item"
          :class="{ 'is-selected': selectedStore === i }"
          @click="selectedStore = i"
        >
          <div style="display:flex; justify-content:space-between; align-items:flex-start;">
            <div style="flex:1;">
              <div class="store-name">{{ item.name }}</div>
              <div class="store-addr">{{ item.addr }}</div>
              <div class="store-meta">距您 {{ item.dist }}km · {{ item.tag }}</div>
            </div>
            <div v-if="selectedStore === i" style="color:var(--color-button-primary);"><AppIcon name="check" :size="22" /></div>
          </div>
        </div>
        <div class="hint" style="margin-top:14px;">
          <strong>线索三级分配</strong>：店内已传 > 在修不在保 > 您的选店
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-top:18px;">
          <button class="btn-secondary" @click="goNext(true)">跳过</button>
          <button class="btn-primary is-block" @click="goNext(false)">完成</button>
        </div>
      </div>

      <!-- 步骤 4 -->
      <div v-if="step === 4" style="padding:24px 0; text-align:center;">
        <div class="success-icon">
          <AppIcon name="check" :size="40" />
        </div>
        <div class="text-title">上传成功</div>
        <div class="text-secondary" style="margin-top:6px; margin-bottom:20px;">您的保单已生成续保线索</div>
        <div class="card" style="text-align:left;">
          <div class="info-row"><span class="label">保单到期</span><span class="value">2026-06-01</span></div>
          <div class="info-row"><span class="label">距到期</span><span class="value" style="color:var(--color-accent-strong);">22 天</span></div>
          <div class="info-row"><span class="label">指定门店</span><span class="value">{{ selectedStore >= 0 ? stores[selectedStore].name : '未指定' }}</span></div>
          <div class="info-row"><span class="label">续保提醒</span><span class="value" style="color:var(--color-success);">已开启</span></div>
        </div>
        <button class="btn-primary is-block" style="margin-top:18px;" @click="$router.push('/home')">返回服务首页</button>
        <button class="btn-secondary" style="margin-top:10px;" @click="$router.push('/group')">联系顾问</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import AppIcon from '../components/common/AppIcon.vue';
import { useSceneStore } from '../stores/scene';
import { stores } from '../utils/mockData';

const router = useRouter();
const sceneStore = useSceneStore();
const step = ref(1);
const selectedStore = ref(-1);
const steps = ['选保单', 'OCR 识别', '选店', '完成'];

function onBack() {
  if (step.value > 1) step.value--;
  else router.back();
}
function goNext(skip) {
  if (skip) selectedStore.value = -1;
  step.value = 4;
  // 演示效果：上传完成后切换为 S5
  sceneStore.markUploaded();
}
</script>

<style scoped>
.success-icon {
  width: 80px; height: 80px; border-radius: 50%;
  background: var(--color-success-soft);
  margin: 0 auto 16px;
  display: grid; place-items: center;
  color: var(--color-success);
}
</style>

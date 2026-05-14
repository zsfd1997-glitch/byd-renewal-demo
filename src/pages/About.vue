<template>
  <div class="page-container">
    <div class="nav-header">
      <button class="nav-back" @click="$router.back()"><AppIcon name="back" :size="22" /></button>
      <div class="nav-title">方案说明</div>
      <div class="nav-spacer"></div>
    </div>
    <div class="page-scroll" style="padding-top:8px;">
      <div class="card" style="margin-bottom:12px;">
        <div class="text-caption">方案版本</div>
        <div class="text-h2" style="margin-top:4px;">客户端续保服务能力建设方案 v5.1</div>
        <div class="text-secondary" style="margin-top:4px;">2026.05.10 · 郭珂宇</div>
      </div>
      <div class="card" style="margin-bottom:12px;">
        <div class="text-h2" style="margin-bottom:8px;">核心定位</div>
        <div class="text-body">"不出单的续保管家"——APP 端做"提醒/解读/教育/引流"四件事</div>
      </div>
      <div class="card" style="margin-bottom:12px;">
        <div class="text-h2" style="margin-bottom:10px;">战略 4 红线</div>
        <div class="text-body" style="line-height:2;">
          · 不直接出单<br>
          · 不比价 / 不背刺店端<br>
          · 不直接展店端保单<br>
          · 引流管家群
        </div>
      </div>
      <div class="card" style="margin-bottom:12px;">
        <div class="text-h2" style="margin-bottom:8px;">方法论</div>
        <div class="text-body" style="line-height:1.8;">
          <strong>双钻</strong>：Discover → Define → Develop → Deliver<br>
          <strong>UJM</strong>：6 阶段用户旅程地图<br>
          <strong>3 大场景</strong>：认知 / 决策 / 临门
        </div>
      </div>
      <div class="card" style="cursor:pointer;" @click="$router.push('/roadmap')">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <div class="text-caption">v5.1 新增</div>
            <div class="text-h2" style="margin-top:4px;">📍 后续规划 Roadmap</div>
            <div class="text-secondary" style="margin-top:4px;">3 阶段演进：不出单 → 半出单 → 闭环出单</div>
          </div>
          <AppIcon name="chevron" :size="18" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import AppIcon from '../components/common/AppIcon.vue';
</script>

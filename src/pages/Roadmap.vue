<template>
  <div class="page-container">
    <div class="nav-header">
      <button class="nav-back" @click="$router.back()"><AppIcon name="back" :size="22" /></button>
      <div class="nav-title">后续规划</div>
      <div class="nav-spacer"></div>
    </div>

    <div class="hero">
      <div class="hero-label">ROADMAP · 三阶段演进</div>
      <div class="hero-title">从"不出单"<br>到"APP 闭环出单"</div>
      <div class="hero-desc">本期 Phase 1 不出单不是终态，是为了把"店端 + 迪保 + 客户 + 比亚迪"四方利益模型先跑通</div>
    </div>

    <div class="page-scroll" style="padding-top:16px;">
      <div class="card phase-card phase-1">
        <div class="phase-head">
          <div>
            <span class="pill pill-success">当前 Phase 1</span>
            <div class="phase-title">不出单的续保管家</div>
            <div class="text-caption" style="margin-top:2px;">2026 H1-H2 · 本方案</div>
          </div>
          <div class="phase-emoji">📍</div>
        </div>
        <div class="hint hint-success">APP 端做"提醒/解读/教育/引流"四件事，引流到管家群完成续保</div>
      </div>

      <div class="arrow">↓</div>

      <div class="card phase-card phase-2">
        <div class="phase-head">
          <div>
            <span class="pill pill-warning">Phase 2</span>
            <div class="phase-title">顾问辅助半出单</div>
            <div class="text-caption" style="margin-top:2px;">2027 H1 · 试点</div>
          </div>
          <div class="phase-emoji">🤝</div>
        </div>
        <div class="text-body" style="margin-bottom:12px;">
          APP 提供前端体验，<strong>出单仍由顾问后台操作</strong>——保护店端 KPI
        </div>
        <div class="hint hint-warn">
          <div style="font-weight:700; margin-bottom:6px;">启动条件（必须全部满足）</div>
          <div style="line-height:1.8;">
            ✓ Phase 1 闭环率达基线<br>
            ✓ 顾问 SOP + SLA 达标<br>
            ✓ 营销平台数据准确性 95%+<br>
            ✓ 店端共识 + KPI 联动方案
          </div>
        </div>
      </div>

      <div class="arrow">↓</div>

      <div class="card phase-card phase-3">
        <div class="phase-head">
          <div>
            <span class="pill pill-info">Phase 3</span>
            <div class="phase-title">APP 内闭环出单</div>
            <div class="text-caption" style="margin-top:2px;">2027 H2+ · 终态</div>
          </div>
          <div class="phase-emoji">🚀</div>
        </div>
        <div class="text-body" style="margin-bottom:12px;">
          完整在线出单：多保司比价 → 自主选择 → 在线支付 → 保单回传
        </div>
        <div class="hint" style="background:var(--color-danger-soft); color:var(--color-danger);">
          <div style="font-weight:700; margin-bottom:6px;">启动条件（缺一不可）</div>
          <div style="line-height:1.8;">
            ✓ Phase 2 验证 APP 出单转化<br>
            ✓ <strong>迪保新分润机制达成</strong><br>
            ✓ 店端利益保护机制<br>
            ✓ 监管合规 + 售后管家闭环
          </div>
        </div>
      </div>

      <div class="card summary-card">
        <div style="font-size:13px; opacity:0.6; margin-bottom:6px;">一句话定调</div>
        <div style="font-size:14px; line-height:1.7;">
          当前<strong>收着做</strong>不是不能做，是为了把"店端 + 迪保 + 客户 + 比亚迪"四方利益模型先跑通。<br><br>
          Phase 1 跑出来的<strong style="color:var(--color-accent);">闭环率数据 + 店端共识 + 迪保协同经验</strong>，就是 Phase 2/3 解开"不出单"红线的钥匙。
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import AppIcon from '../components/common/AppIcon.vue';
</script>

<style scoped>
.hero {
  background: var(--color-button-primary); color: #fff;
  padding: 24px 20px;
}
.hero-label { font-size: 12px; opacity: 0.6; letter-spacing: 0.05em; }
.hero-title { font-size: 20px; font-weight: 800; margin-top: 8px; line-height: 1.4; }
.hero-desc { font-size: 13px; opacity: 0.7; margin-top: 8px; line-height: 1.6; }

.phase-card { margin-bottom: 14px; }
.phase-1 { border-left: 4px solid var(--color-success); }
.phase-2 { border-left: 4px solid var(--color-accent); }
.phase-3 { border-left: 4px solid var(--color-link); }

.phase-head {
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: 10px;
}
.phase-title {
  font-size: 17px; font-weight: 700;
  color: var(--color-text-title); letter-spacing: -0.01em;
  margin-top: 8px;
}
.phase-emoji { font-size: 28px; }
.arrow { text-align: center; color: var(--color-text-secondary); font-size: 18px; margin: 4px 0; }

.summary-card {
  background: var(--color-button-primary); color: #fff;
  border: none; margin-top: 14px;
}
</style>

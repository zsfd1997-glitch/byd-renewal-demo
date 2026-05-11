<template>
  <aside class="control-panel">
    <template v-if="side === 'left'">
      <div class="panel-title">续保 Demo · v5.2</div>
      <div class="panel-sub">完整链路演示 · 路由可点</div>

      <div class="panel-section">完整链路演示</div>
      <button class="scene-btn primary-btn" @click="resetAndStart">▶ 从启动页开始</button>

      <div class="panel-section">用户场景切换</div>
      <button v-for="s in sceneStore.sceneList"
              :key="s.id"
              class="scene-btn"
              :class="{ active: sceneStore.currentId === s.id }"
              @click="switchScene(s.id)">
        <div class="scene-btn-title">{{ tagOf(s) }} {{ s.title }}</div>
        <div class="scene-btn-desc">{{ s.subtitle }}</div>
      </button>

      <div class="panel-section">直接跳转</div>
      <button class="scene-btn" @click="goto('/home')">服务首页</button>
      <button class="scene-btn" @click="goto('/upload')">保单 OCR 上传</button>
      <button class="scene-btn" @click="goto('/benefits')">权益清单</button>
      <button class="scene-btn" @click="goto('/knowledge')">续保知识</button>
      <button class="scene-btn" @click="goto('/group')">管家群对话</button>
      <button class="scene-btn" @click="goto('/notifications')">通知中心</button>
      <button class="scene-btn" @click="goto('/roadmap')">📍 后续规划 Roadmap</button>
      <button class="scene-btn" @click="goto('/about')">方案说明</button>
    </template>

    <template v-else>
      <div class="panel-title">当前场景方案要点</div>
      <div v-if="current">
        <div style="margin: 12px 0;">
          <span class="pill" :class="current.pillClass">{{ current.tag }} · {{ current.title }}</span>
        </div>
        <div style="font-size: 13px; opacity: 0.85; line-height: 1.6; margin-bottom: 16px;">
          {{ current.fullDesc }}
        </div>
        <div class="panel-section">关键决策</div>
        <ul style="font-size: 12px; opacity: 0.85; line-height: 1.7; padding-left: 16px;">
          <li v-for="d in current.decisions" :key="d">{{ d }}</li>
        </ul>
        <div class="panel-section">数据支撑</div>
        <div style="font-size: 12px; opacity: 0.75;">{{ current.data }}</div>
      </div>

      <div class="panel-section">战略 4 红线</div>
      <ul style="font-size: 12px; opacity: 0.85; line-height: 1.8; padding-left: 16px;">
        <li>不直接出单</li>
        <li>不比价 / 不背刺店端</li>
        <li>不直接展店端保单</li>
        <li>引流管家群</li>
      </ul>

      <div class="panel-section">登录状态</div>
      <div style="font-size: 12px; opacity: 0.85; padding: 8px 12px; background: rgba(255,255,255,0.04); border-radius: 8px;">
        <div v-if="auth.isLoggedIn">
          ✓ 已登录：{{ auth.user.phone }}
          <button @click="auth.logout()" style="display:block; margin-top:8px; color:#fca5a5; background:none; border:none; cursor:pointer; padding:0;">退出登录</button>
        </div>
        <div v-else style="opacity: 0.6;">未登录</div>
      </div>
    </template>
  </aside>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useSceneStore } from '../stores/scene';
import { useAuthStore } from '../stores/auth';

defineProps({ side: { type: String, default: 'left' } });

const router = useRouter();
const sceneStore = useSceneStore();
const auth = useAuthStore();
const current = computed(() => sceneStore.current);

function tagOf(s) {
  if (s.tag === '认知建立') return '🏠';
  if (s.tag === '决策辅助') return '⚖️';
  if (s.tag === '临门转化') return '🚨';
  return '📭';
}

function switchScene(id) {
  sceneStore.setScene(id);
  if (router.currentRoute.value.path !== '/home') {
    if (auth.isLoggedIn) router.push('/home');
    else router.push('/login');
  }
}

function goto(path) {
  router.push(path);
}

function resetAndStart() {
  auth.logout();
  router.push('/splash');
}
</script>

<style scoped>
.control-panel {
  width: 300px;
  background: rgba(255, 255, 255, 0.04);
  backdrop-filter: blur(16px);
  border-radius: 20px;
  padding: 20px;
  color: #fff;
  max-height: 820px;
  overflow-y: auto;
  border: 1px solid rgba(255, 255, 255, 0.08);
}
.control-panel::-webkit-scrollbar { width: 6px; }
.control-panel::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.2); border-radius: 3px; }
.panel-title { font-size: 16px; font-weight: 700; margin-bottom: 4px; }
.panel-sub { font-size: 12px; opacity: 0.65; margin-bottom: 16px; }
.panel-section {
  font-size: 11px; opacity: 0.5;
  margin: 16px 0 8px;
  font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase;
}
.scene-btn {
  display: block; width: 100%; text-align: left;
  padding: 10px 12px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: #fff; border-radius: 10px;
  margin-bottom: 6px;
  cursor: pointer;
  font-size: 12px;
  transition: all 0.15s;
}
.scene-btn:hover { background: rgba(255, 255, 255, 0.08); border-color: rgba(255, 255, 255, 0.18); }
.scene-btn.active { background: rgba(255, 255, 255, 0.18); border-color: rgba(255, 255, 255, 0.4); }
.scene-btn.primary-btn {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  border: none;
  font-weight: 700;
  text-align: center;
  padding: 12px;
}
.scene-btn-title { font-weight: 600; }
.scene-btn-desc { opacity: 0.6; font-size: 11px; margin-top: 2px; }
.pill {
  display: inline-flex; align-items: center; justify-content: center;
  min-height: 22px; padding: 2px 10px; border-radius: 9999px;
  font-size: 11px; font-weight: 700;
}
.pill-warning { background: rgba(245, 166, 35, 0.2); color: #fbbf24; }
.pill-danger { background: rgba(217, 45, 32, 0.2); color: #fca5a5; }
.pill-info { background: rgba(37, 99, 235, 0.2); color: #93c5fd; }
.pill-neutral { background: rgba(255, 255, 255, 0.1); color: rgba(255, 255, 255, 0.7); }
@media (max-width: 1280px) { .control-panel { width: 260px; } }
@media (max-width: 1100px) { .control-panel { width: 100%; max-width: 390px; max-height: 280px; } }
</style>

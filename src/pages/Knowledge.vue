<template>
  <div class="page-container">
    <div class="nav-header">
      <button class="nav-back" @click="onBack"><AppIcon name="back" :size="22" /></button>
      <div class="nav-title">{{ currentArticle ? '续保科普' : '续保知识' }}</div>
      <div class="nav-spacer"></div>
    </div>

    <!-- 详情 -->
    <div v-if="currentArticle" class="page-scroll" style="padding-top:16px;">
      <div class="text-caption">{{ currentArticle.category }} · 1 分钟阅读</div>
      <div class="article-title">{{ currentArticle.title }}</div>
      <div class="text-body" style="line-height:1.8;" v-html="currentArticle.content"></div>
      <div class="card" style="background:var(--color-bg-muted); margin-top:24px; border:none;">
        <div style="font-size:14px; font-weight:600; color:var(--color-text-title); margin-bottom:6px;">还有疑问？</div>
        <div class="text-secondary" style="margin-bottom:12px;">联系您的续保顾问获取专属建议</div>
        <button class="btn-primary is-block" @click="$router.push('/group')">联系张师傅</button>
      </div>
    </div>

    <!-- 列表 -->
    <template v-else>
      <div class="hero">
        <div class="hero-title">续保前要知道的 5 件事</div>
        <div class="hero-sub">来自资深续保专员的经验</div>
      </div>
      <div class="page-scroll" style="padding-top:16px;">
        <div v-for="(a, i) in articles" :key="a.id" class="card" style="margin-bottom:10px; cursor:pointer;" @click="currentArticle = a">
          <div style="display:flex; gap:12px; align-items:flex-start;">
            <div class="a-icon"><AppIcon :name="a.icon" :size="18" /></div>
            <div style="flex:1;">
              <div class="text-caption">第 {{ i + 1 }} 件</div>
              <div style="font-size:15px; font-weight:600; color:var(--color-text-title); margin-top:2px;">{{ a.title }}</div>
              <div class="text-secondary" style="margin-top:4px;">{{ a.summary }}</div>
            </div>
            <AppIcon name="chevron" :size="16" />
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import AppIcon from '../components/common/AppIcon.vue';
import { articles } from '../utils/mockData';

const router = useRouter();
const currentArticle = ref(null);

function onBack() {
  if (currentArticle.value) currentArticle.value = null;
  else router.back();
}
</script>

<style scoped>
.hero {
  background: var(--color-button-primary); color: #fff;
  padding: 20px; margin: 4px 16px 0; border-radius: 20px;
}
.hero-title { font-size: 18px; font-weight: 700; }
.hero-sub { font-size: 12px; opacity: 0.6; margin-top: 4px; }

.article-title {
  font-size: 22px; font-weight: 800;
  color: var(--color-text-title); letter-spacing: -0.02em;
  margin: 8px 0 16px;
}
.a-icon {
  width: 36px; height: 36px; border-radius: 12px;
  background: var(--color-bg-muted); color: var(--color-text-title);
  display: grid; place-items: center; flex-shrink: 0;
}
</style>

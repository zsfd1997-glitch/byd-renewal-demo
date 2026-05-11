<template>
  <div class="page-container chat-page">
    <div class="nav-header chat-nav">
      <button class="nav-back" @click="$router.back()"><AppIcon name="back" :size="22" /></button>
      <div class="nav-title">续保管家群 (3)</div>
      <button class="nav-back" style="margin-left:0; margin-right:-8px; justify-content:flex-end;">
        <AppIcon name="more" :size="20" />
      </button>
    </div>

    <div class="chat-area" ref="chatRef">
      <div class="bubble-system">您已加入"续保管家群" · 续保专员将为您服务</div>
      <div class="bubble-system">张师傅 加入了群聊</div>

      <div v-for="(m, i) in messages" :key="i">
        <div v-if="m.from === 'advisor'" class="msg-row">
          <AdvisorAvatar size="sm" />
          <div>
            <div class="msg-name">张师傅 · 续保专员</div>
            <div class="bubble-advisor">{{ m.text }}</div>
          </div>
        </div>
        <div v-else-if="m.from === 'customer'" style="text-align:right;">
          <div class="bubble-customer">{{ m.text }}</div>
        </div>
        <div v-else class="bubble-system">{{ m.text }}</div>
      </div>

      <div v-if="typing" class="msg-row">
        <AdvisorAvatar size="sm" />
        <div class="bubble-advisor typing">
          <span class="dots">●●●</span>
          <span style="font-size:11px; color:#888; margin-left:6px;">张师傅 正在输入</span>
        </div>
      </div>
    </div>

    <div class="quick-pills">
      <button v-for="q in quickQuestions" :key="q" class="quick-pill" @click="sendQuick(q)">{{ q }}</button>
    </div>

    <div class="chat-input-bar">
      <input class="chat-input" v-model="input" placeholder="输入消息..." @keypress.enter="send" />
      <button class="chat-send-btn" @click="send"><AppIcon name="send" :size="16" /></button>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick } from 'vue';
import AppIcon from '../components/common/AppIcon.vue';
import AdvisorAvatar from '../components/common/AdvisorAvatar.vue';
import { advisorReplyMap, quickQuestions } from '../utils/mockData';

const input = ref('');
const typing = ref(false);
const chatRef = ref(null);
const messages = ref([
  { from: 'advisor', text: '您好！我是张师傅，您的续保专员。看到您打开了续保管家群，需要我为您准备本店续保方案吗？' },
  { from: 'system', text: '点击下方常见问题快速咨询' }
]);

async function scrollToBottom() {
  await nextTick();
  if (chatRef.value) chatRef.value.scrollTop = chatRef.value.scrollHeight;
}

function send() {
  if (!input.value.trim()) return;
  const userMsg = input.value;
  messages.value.push({ from: 'customer', text: userMsg });
  input.value = '';
  scrollToBottom();
  typing.value = true;
  setTimeout(() => {
    typing.value = false;
    messages.value.push({
      from: 'advisor',
      text: advisorReplyMap[userMsg] || '收到您的消息，张师傅会尽快回复您～'
    });
    scrollToBottom();
  }, 1500);
}

function sendQuick(q) {
  input.value = q;
  send();
}
</script>

<style scoped>
.chat-page { background: #ededed; }
.chat-nav { background: rgba(237, 237, 237, 0.92); }

.chat-area { background: #ededed; flex: 1; overflow-y: auto; padding: 12px; }
.chat-area::-webkit-scrollbar { display: none; }

.msg-row {
  display: flex; align-items: flex-start; gap: 8px; margin-bottom: 12px;
}
.msg-name {
  font-size: 11px; color: #888; margin-bottom: 4px; padding-left: 4px;
}

.bubble-customer {
  background: #95ec69; color: #1a1a1a;
  padding: 10px 14px; border-radius: 6px;
  display: inline-block; max-width: 75%; margin-bottom: 12px;
  font-size: 15px; line-height: 22px; word-break: break-all;
  text-align: left;
}
.bubble-advisor {
  background: #fff; color: #1a1a1a;
  padding: 10px 14px; border-radius: 6px;
  max-width: 75%; font-size: 15px; line-height: 22px;
}
.bubble-advisor.typing {
  display: flex; align-items: center;
}
.bubble-system {
  background: rgba(0, 0, 0, 0.06); color: var(--color-text-secondary);
  padding: 6px 12px; border-radius: 12px; font-size: 12px;
  margin: 12px auto; max-width: 80%; text-align: center;
  display: block; width: fit-content;
}
.dots { animation: pulse 1s infinite; }

.quick-pills {
  background: rgba(255, 255, 255, 0.92); backdrop-filter: blur(12px);
  padding: 10px 12px;
  display: flex; flex-wrap: wrap; gap: 6px;
  border-top: 1px solid var(--color-border);
}
.quick-pill {
  background: #fff; border: 1px solid var(--color-border);
  color: var(--color-text-title);
  padding: 7px 12px; border-radius: 9999px;
  font-size: 12px; cursor: pointer;
}
.quick-pill:active { background: var(--color-bg-muted); }

.chat-input-bar {
  background: #f7f7f7;
  padding: 8px 12px calc(8px + env(safe-area-inset-bottom));
  display: flex; gap: 8px; align-items: center;
  border-top: 1px solid var(--color-border);
}
.chat-input {
  flex: 1; padding: 10px 14px; background: #fff;
  border: 1px solid var(--color-border); border-radius: 18px;
  font-size: 14px;
}
.chat-send-btn {
  background: var(--color-button-primary); color: #fff;
  width: 36px; height: 36px; border-radius: 50%;
  display: grid; place-items: center;
}
</style>

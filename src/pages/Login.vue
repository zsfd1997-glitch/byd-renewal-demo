<template>
  <div class="page-container login-page">
    <div class="page-scroll" style="padding-top: 40px;">
      <div class="login-header">
        <div class="login-title">您好，<br>欢迎来到 BYD</div>
        <div class="login-sub">登录查看您的爱车续保服务</div>
      </div>

      <div class="form-block">
        <div class="form-row">
          <span class="form-prefix">+86</span>
          <input
            v-model="phone"
            class="form-input"
            type="tel"
            maxlength="11"
            placeholder="请输入手机号"
          />
        </div>
        <div class="form-row">
          <input
            v-model="code"
            class="form-input"
            type="text"
            maxlength="6"
            placeholder="请输入 6 位验证码"
          />
          <button class="code-btn" :disabled="cooldown > 0 || !validPhone" @click="sendCode">
            {{ cooldown > 0 ? `${cooldown}s` : '获取验证码' }}
          </button>
        </div>

        <label class="agreement">
          <input type="checkbox" v-model="agreed" />
          <span>已阅读并同意《用户协议》和《隐私政策》</span>
        </label>

        <button class="btn-primary is-block" :disabled="!canLogin" @click="onLogin" style="margin-top:24px;">
          登录
        </button>

        <div v-if="hint" class="form-hint">{{ hint }}</div>
      </div>

      <div class="quick-login">
        <div class="divider"><span>快捷登录</span></div>
        <div class="quick-options">
          <div class="quick-icon" title="微信">💬</div>
          <div class="quick-icon" title="Apple ID"></div>
        </div>
      </div>

      <div class="dev-tip">
        <strong>📱 演示提示</strong>：随便填一个 11 位手机号，验证码任意 6 位即可登录
        <button class="dev-fill-btn" @click="fillDemo">一键填充并登录</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const router = useRouter();
const auth = useAuthStore();
const phone = ref('');
const code = ref('');
const agreed = ref(false);
const cooldown = ref(0);
const hint = ref('');

const validPhone = computed(() => /^1\d{10}$/.test(phone.value));
const canLogin = computed(() => validPhone.value && code.value.length === 6 && agreed.value);

let timer;
function sendCode() {
  if (!validPhone.value) {
    hint.value = '请输入正确的手机号';
    return;
  }
  cooldown.value = 60;
  timer = setInterval(() => {
    cooldown.value--;
    if (cooldown.value <= 0) clearInterval(timer);
  }, 1000);
  hint.value = '验证码已发送（演示版任意 6 位均可）';
}

function onLogin() {
  if (!canLogin.value) return;
  auth.login(phone.value);
  router.replace('/home');
}

function fillDemo() {
  phone.value = '13800138000';
  code.value = '888888';
  agreed.value = true;
  setTimeout(onLogin, 200);
}
</script>

<style scoped>
.login-page { background: var(--color-bg-base); }
.login-header { padding: 0 4px 32px; }
.login-title {
  font-size: 32px; font-weight: 800; line-height: 1.3;
  color: var(--color-text-title); letter-spacing: -0.02em;
}
.login-sub { font-size: 14px; color: var(--color-text-secondary); margin-top: 12px; }

.form-block {}
.form-row {
  display: flex; align-items: center; gap: 8px;
  background: #fff; border: 1px solid var(--color-border);
  border-radius: 14px; padding: 4px 16px;
  margin-bottom: 12px;
  height: 56px;
}
.form-prefix { font-size: 16px; font-weight: 600; color: var(--color-text-title); padding-right: 8px; border-right: 1px solid var(--color-border); }
.form-input {
  flex: 1; border: none; background: none;
  font-size: 16px; padding: 0 8px; height: 100%;
  color: var(--color-text-title);
}
.form-input::placeholder { color: var(--color-text-secondary); }
.code-btn {
  background: none; border: none; color: var(--color-link);
  font-size: 13px; font-weight: 600; cursor: pointer;
  padding: 6px 12px; flex-shrink: 0;
}
.code-btn:disabled { color: var(--color-text-secondary); cursor: not-allowed; }

.agreement {
  display: flex; align-items: center; gap: 8px;
  margin-top: 16px;
  font-size: 12px; color: var(--color-text-secondary);
}
.agreement input { width: 14px; height: 14px; accent-color: var(--color-button-primary); }
.agreement span { line-height: 1.5; }

.btn-primary:disabled { opacity: 0.4; cursor: not-allowed; }
.form-hint {
  margin-top: 12px; font-size: 12px;
  color: var(--color-accent-strong); text-align: center;
}

.quick-login { margin-top: 40px; }
.divider {
  display: flex; align-items: center; justify-content: center;
  font-size: 12px; color: var(--color-text-secondary);
  margin-bottom: 20px;
}
.divider::before, .divider::after {
  content: ''; flex: 1; height: 1px; background: var(--color-border);
}
.divider span { padding: 0 12px; }
.quick-options { display: flex; justify-content: center; gap: 32px; }
.quick-icon {
  width: 44px; height: 44px;
  border-radius: 50%; background: #fff;
  border: 1px solid var(--color-border);
  display: grid; place-items: center;
  font-size: 22px; cursor: pointer;
}

.dev-tip {
  margin-top: 32px; padding: 14px;
  background: #fff7e6; border: 1px dashed var(--color-accent);
  border-radius: 12px;
  font-size: 12px; color: var(--color-accent-strong);
  line-height: 1.6;
}
.dev-fill-btn {
  display: block; margin-top: 10px;
  background: var(--color-accent-strong); color: #fff;
  border: none; padding: 8px 16px;
  border-radius: 10px; font-size: 12px; font-weight: 600;
  cursor: pointer;
}
</style>

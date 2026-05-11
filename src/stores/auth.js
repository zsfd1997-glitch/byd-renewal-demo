import { defineStore } from 'pinia';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: null
  }),
  getters: {
    isLoggedIn: (state) => !!state.token
  },
  actions: {
    login(phone) {
      this.user = { phone, name: '老板', avatar: '' };
      this.token = 'mock-token-' + Date.now();
    },
    logout() {
      this.user = null;
      this.token = null;
    }
  }
});

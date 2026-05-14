import { createRouter, createWebHashHistory } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const routes = [
  { path: '/', redirect: '/splash' },
  { path: '/splash', name: 'splash', component: () => import('../pages/Splash.vue'), meta: { public: true } },
  { path: '/login', name: 'login', component: () => import('../pages/Login.vue'), meta: { public: true } },
  { path: '/home', name: 'home', component: () => import('../pages/Home.vue') },
  { path: '/upload', name: 'upload', component: () => import('../pages/Upload.vue') },
  { path: '/benefits', name: 'benefits', component: () => import('../pages/Benefits.vue') },
  { path: '/knowledge', name: 'knowledge', component: () => import('../pages/Knowledge.vue') },
  { path: '/group', name: 'group', component: () => import('../pages/Group.vue') },
  { path: '/notifications', name: 'notifications', component: () => import('../pages/Notifications.vue') },
  { path: '/roadmap', name: 'roadmap', component: () => import('../pages/Roadmap.vue') },
  { path: '/about', name: 'about', component: () => import('../pages/About.vue') }
];

const router = createRouter({
  history: createWebHashHistory(),
  routes
});

router.beforeEach((to, from, next) => {
  const auth = useAuthStore();
  if (!to.meta?.public && !auth.isLoggedIn) {
    next({ name: 'login' });
  } else {
    next();
  }
});

export default router;

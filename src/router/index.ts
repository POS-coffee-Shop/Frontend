import { createRouter, createWebHistory } from 'vue-router'
import AdminLayout from '../components/adminLayout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/admin'
    },
    {
      path: '/admin',
      component: AdminLayout,
      props: {
        title: 'Admin Dashboard'
      },
      children: []
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/Auth/login.vue'),
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('@/Auth/Register.vue'),
    },
  ],
})

export default router

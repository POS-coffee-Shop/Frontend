
import { createRouter, createWebHistory } from 'vue-router'
import AdminLayout from '../components/adminLayout.vue'
import UserManagement from '../users/UserManagement.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      redirect: '/admin/users'
    },
    {
      path: '/admin',
      component: AdminLayout,
      props: {
        title: 'User Management'
      },
      children: [
        {
          path: 'users',
          component: UserManagement
        }
      ]
    }
  ]
})

export default router

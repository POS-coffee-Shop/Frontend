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
      path: '/categories',
      component: AdminLayout,
      props: {
        title: 'Category Management'
      },
      children: [
        {
          path: '',
          name: 'categories',
          component: () => import('@/categories/CategoryManagementPage.vue'),
        },
        {
          path: 'add',
          name: 'category-add',
          component: () => import('@/categories/pages/AddCategoryPage.vue'),
        },
        {
          path: ':id/edit',
          name: 'category-edit',
          component: () => import('@/categories/pages/EditCategoryPage.vue'),
        },
        {
          path: ':id/delete',
          name: 'category-delete',
          component: () => import('@/categories/pages/DeleteCategoryPage.vue'),
        }
      ]
    },
    {
      path: '/inventory',
      component: AdminLayout,
      props: {
        title: 'Inventory'
      },
      children: [
        {
          path: '',
          name: 'inventory',
          component: () => import('@/pages/InventoryPage.vue'),
        },
        {
          path: ':id/update',
          name: 'inventory-update',
          component: () => import('@/pages/InventoryUpdatePage.vue'),
        }
      ]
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

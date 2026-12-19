import { createRouter, createWebHistory } from 'vue-router'
import AdminLayout from '../components/adminLayout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/admin/checkout',
    },
    {
      path: '/admin',
      component: AdminLayout,
<<<<<<< HEAD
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
      path: '/login',
      name: 'login',
      component: () => import('@/Auth/login.vue'),
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('@/Auth/Register.vue'),
=======
      children: [
        {
          path: '',
          redirect: '/admin/checkout',
        },
        {
          path: 'checkout',
          name: 'checkout',
          component: () => import('@/views/CheckoutView.vue'),
          meta: { title: 'POS Checkout' },
        },
        {
          path: 'payment',
          name: 'payment',
          component: () => import('@/views/PaymentView.vue'),
          meta: { title: 'Payment' },
        },
      ],
>>>>>>> feature/checkout&payment
    },
  ],
})

export default router

import { createRouter, createWebHistory } from 'vue-router'
import AdminLayout from '../components/adminLayout.vue'
import UserManagement from '../users/UserManagement.vue'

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
      props: {
        title: 'Admin Dashboard',
      },
      children: [
        {
          path: 'users',
          name: 'user-management',
          component: UserManagement,
          meta: { title: 'User Management' },
        },
        {
          path: 'products',
          name: 'product-management',
          component: () => import('@/products/ProductManagement.vue'),
          meta: { title: 'Product Management' },
        },
        {
          path: 'checkout',
          name: 'pos-checkout',
          component: () => import('@/features/pos/checkout/CheckoutPage.vue'),
          meta: { title: 'POS Checkout' },
        },
        {
          path: 'payment',
          name: 'pos-payment',
          component: () => import('@/features/pos/payment/PaymentPage.vue'),
          meta: { title: 'Payment' },
        },
        {
          path: 'receipt',
          name: 'pos-receipt',
          component: () => import('@/features/pos/receipt/ReceiptPage.vue'),
          meta: { title: 'Receipt' },
        },
        {
          path: 'reports',
          name: 'sales-reports',
          component: () => import('@/reports/SalesReportsPage.vue'),
          meta: { title: 'Sales Reports' },
        },
      ],
    },
    {
      path: '/categories',
      component: AdminLayout,
      props: {
        title: 'Category Management',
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
        },
      ],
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

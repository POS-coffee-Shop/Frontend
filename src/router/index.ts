import { createRouter, createWebHistory } from 'vue-router'
import AdminLayout from '../components/adminLayout.vue'
import UserManagement from '../users/UserManagement.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/admin',
    },
    {
      path: '/admin',
      component: AdminLayout,
      props: {
        title: 'Admin Dashboard',
      },
      children: [
        {
          path: '',
<<<<<<< HEAD
          name: 'dashboard',
=======
          name: 'admin-dashboard',
>>>>>>> 8f69225 (solve problem)
          component: () => import('@/pages/DashboardPage.vue'),
          meta: { title: 'Dashboard' },
        },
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
          path: 'inventory',
          name: 'admin-inventory',
          component: () => import('@/pages/InventoryPage.vue'),
          meta: { title: 'Inventory' },
        },
        {
          path: 'inventory/restock',
          name: 'admin-inventory-restock',
          component: () => import('@/pages/RestockInventoryPage.vue'),
          meta: { title: 'Restock Inventory' },
        },
        {
          path: 'inventory/:id/update',
          name: 'admin-inventory-update',
          component: () => import('@/pages/InventoryUpdatePage.vue'),
          meta: { title: 'Update stock' },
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
<<<<<<< HEAD
          path: 'inventory',
          name: 'admin-inventory',
          component: () => import('@/pages/InventoryPage.vue'),
          meta: { title: 'Inventory' },
        },
        {
          path: 'inventory/restock',
          name: 'admin-inventory-restock',
          component: () => import('@/pages/RestockInventoryPage.vue'),
          meta: { title: 'Restock Inventory' },
        },
        {
          path: 'inventory/:id/update',
          name: 'admin-inventory-update',
          component: () => import('@/pages/InventoryUpdatePage.vue'),
          meta: { title: 'Update Stock' },
        },
        {
=======
>>>>>>> 8f69225 (solve problem)
          path: 'sales',
          name: 'sales-history',
          component: () => import('@/pages/SalesHistoryPage.vue'),
          meta: { title: 'Sales History' },
        },
        {
          path: 'sales/:id',
          name: 'sales-order-detail',
          component: () => import('@/pages/SalesOrderDetailPage.vue'),
          meta: { title: 'Order Detail' },
        },
        {
          path: 'sales/:id/void',
          name: 'sales-void',
          component: () => import('@/pages/VoidSalePage.vue'),
          meta: { title: 'Void Sale' },
        },
        {
          path: 'reports',
<<<<<<< HEAD
          name: 'reports',
          component: () => import('@/pages/ReportsPage.vue'),
          meta: { title: 'Reports' },
=======
          name: 'sales-reports',
          component: () => import('@/reports/SalesReportsPage.vue'),
          meta: { title: 'Sales Reports' },
>>>>>>> 8f69225 (solve problem)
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
      path: '/inventory',
      redirect: '/admin/inventory',
    },
    {
      path: '/inventory/:id/update',
      redirect: (to) => `/admin/inventory/${to.params.id}/update`,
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

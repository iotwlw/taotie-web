import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/auth/Login.vue'),
    meta: { public: true }
  },
  {
    path: '/',
    component: () => import('@/components/layout/index.vue'),
    children: [
      {
        path: '',
        redirect: '/dashboard'
      },
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/index.vue')
      },
      {
        path: 'tasks/category',
        name: 'CategoryTasks',
        component: () => import('@/views/tasks/CategoryTasks.vue')
      },
      {
        path: 'tasks/asin',
        name: 'AsinTasks',
        component: () => import('@/views/tasks/AsinTasks.vue')
      },
      {
        path: 'data/asin-library',
        name: 'AsinLibrary',
        component: () => import('@/views/data/AsinLibrary.vue')
      },
      {
        path: 'data/asin-details',
        name: 'AsinDetails',
        component: () => import('@/views/data/AsinDetails.vue')
      },
      {
        path: 'statistics',
        name: 'Statistics',
        component: () => import('@/views/statistics/index.vue')
      },
      {
        path: 'admin/users',
        name: 'Users',
        component: () => import('@/views/admin/Users.vue'),
        meta: { adminOnly: true }
      },
      {
        path: 'admin/groups',
        name: 'Groups',
        component: () => import('@/views/admin/Groups.vue'),
        meta: { adminOnly: true }
      },
      {
        path: 'admin/resources',
        name: 'Resources',
        component: () => import('@/views/admin/Resources.vue'),
        meta: { adminOnly: true }
      },
      {
        path: 'admin/files',
        name: 'Files',
        component: () => import('@/views/admin/Files.vue'),
        meta: { adminOnly: true }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()

  if (!to.meta.public && !authStore.isAuthenticated) {
    next({ name: 'Login', query: { redirect: to.fullPath } })
  } else if (to.meta.adminOnly && !authStore.isAdmin) {
    next({ name: 'Dashboard' })
  } else {
    next()
  }
})

export default router

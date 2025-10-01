import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/dashboard/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/add-warehouse',
      name: 'newWarehouse',
      component: () => import('../views/dashboard/add-warehouse.vue')
    },
  ],
})

export default router

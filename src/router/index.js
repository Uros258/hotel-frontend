import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

import LoginView from '@/views/LoginView.vue'
import DashboardView from '@/views/DashboardView.vue'
import RoomsView from '@/views/RoomsView.vue'
import GuestsView from '@/views/GuestsView.vue'
import ReservationsView from '@/views/ReservationsView.vue'
import BillsView from '@/views/BillsView.vue'

const routes = [
  { path: '/', redirect: '/dashboard' },
  { path: '/login', component: LoginView },
  { path: '/dashboard', component: DashboardView, meta: { requiresAuth: true } },
  { path: '/rooms', component: RoomsView, meta: { requiresAuth: true } },
  { path: '/guests', component: GuestsView, meta: { requiresAuth: true } },
  { path: '/reservations', component: ReservationsView, meta: { requiresAuth: true } },
  { path: '/bills', component: BillsView, meta: { requiresAuth: true } },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.token) {
    return '/login'
  }
})

export default router
import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '@/views/LoginView.vue'
import HomeView from '@/views/HomeView.vue'
import SecondView from '@/views/SecondView.vue'
import { useUserStore } from '@/stores/user'
import { ROUTES } from '@/const/route.ts'

const routes = [
  { path: ROUTES.LOGIN, component: LoginView },
  { path: ROUTES.HOME, component: HomeView, meta: { requiresAuth: true } },
  { path: ROUTES.SECOND, component: SecondView, meta: { requiresAuth: true } },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach(async (to, from, next) => {
  console.log('[beforeEach]', to.path)

  const userStore = useUserStore()

  if (to.path !== ROUTES.LOGIN && !userStore.user) {
    await userStore.hydrateFromServer()
  }

  if (to.meta.requiresAuth && !userStore.isLoggedIn) {
    return next(ROUTES.LOGIN)
  }

  if (to.path === ROUTES.LOGIN && userStore.isLoggedIn) {
    return next(ROUTES.HOME)
  }

  return next()
})

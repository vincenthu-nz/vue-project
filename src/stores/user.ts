import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import axios from 'axios'
import { API, API_BASE } from '@/const/api.ts'
import { router } from '@/router'

export interface UserInfo {
  id: string
  username: string
  role: string
  // email?: string
  // avatar?: string
  // nickname?: string
}

export const useUserStore = defineStore('user', () => {
  // state
  const user = ref<UserInfo | null>(null)

  // getters (computed)
  const isLoggedIn = computed(() => !!user.value)
  const username = computed(() => user.value?.username ?? '')

  // actions
  async function logoutLocal() {
    user.value = null

    user.value = null
    await router.replace('/login')
    await logout()
  }

  function setUser(u: UserInfo) {
    user.value = u
  }

  function setLogin(u: UserInfo) {
    user.value = u
    console.log('setLogin user =', user.value)
  }

  async function logout() {
    try {
      await axios.post(`${API_BASE}${API.LOGOUT}`, null, { withCredentials: true })
    } catch (e) {
      console.warn('logout api failed', e)
    } finally {
      user.value = null
    }
  }

  async function hydrateFromServer() {
    try {
      const res = await axios.get(`${API_BASE}${API.USER}`, {
        withCredentials: true,
      })

      const payload = res.data
      if (payload?.code === 0 && payload?.data) {
        user.value = payload.data.user ?? payload.data
        console.log('hydrateFromServer user =', user.value)
        return
      }

      user.value = null
    } catch (e) {
      console.error('hydrateFromServer error', e)
      user.value = null
    }
  }

  return {
    // state
    user,

    // getters
    isLoggedIn,
    username,

    // actions
    logoutLocal,
    setUser,
    setLogin,
    logout,
    hydrateFromServer,
  }
})

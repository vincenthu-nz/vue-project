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

  /** 退出登录（Cookie 交给后端清除；无论后端成功与否都清前端） */
  async function logout() {
    try {
      await axios.post(`${API_BASE}${API.LOGOUT}`, null, { withCredentials: true })
    } catch (e) {
      console.warn('logout api failed', e)
    } finally {
      user.value = null
    }
  }

  /** 应用启动或刷新时：通过 Cookie 调后端 profile，填充 user */
  async function hydrateFromServer() {
    try {
      const res = await axios.get(`${API_BASE}${API.USER}`, {
        withCredentials: true,
      })

      // 你注释写的是 { code, data: { user: { … } } }，
      // 但你原代码其实是 this.user = res.data.data
      // 这里做一个更稳的兼容：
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

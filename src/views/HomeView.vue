<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()

const onLogout = async () => {
  userStore.logoutLocal()

  await router.replace('/login')

  await userStore.logout()
}
</script>

<template>
  <div class="flex flex-col items-center justify-center h-full">
    <h1>Welcome, {{ userStore.username }}, You're in HomePage</h1>
    <button @click="onLogout">Logout</button>
  </div>
</template>

<script setup lang="ts">
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

const onLogout = async () => {
  await userStore.logoutLocal()
}
</script>

<template>
  <div>
    <h1>Welcome, {{ userStore.username }}, You're in SecondPage</h1>

    <button @click="onLogout">Logout</button>
  </div>
</template>

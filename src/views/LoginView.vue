<template>
  <div class="min-h-screen flex items-center justify-center bg-slate-100">
    <div class="w-full max-w-md bg-white shadow-md rounded-lg p-8">
      <h1 class="text-2xl font-semibold mb-6 text-center text-black">Login</h1>

      <form @submit.prevent="onSubmit" class="space-y-4">
        <div class="relative">
          <label class="block text-sm font-medium mb-1 text-black"> Username </label>
          <input
            v-model="username"
            type="text"
            class="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
            autocomplete="username"
            required
          />
          <button v-show="isNameShow" type="button" @click="username = ''" class="absolute right-3 top-1/2 text-slate-500 hover:text-slate-800" aria-label="Clear username">
            <Icon icon="heroicons-outline:x-circle" class="w-5 h-5" />
          </button>
        </div>

        <div class="relative">
          <label class="block text-sm font-medium mb-1 text-black"> Password </label>
          <input
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            class="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
            autocomplete="current-password"
            required
          />
          <button
            v-show="isPwdShow"
            type="button"
            @click="togglePassword"
            class="absolute right-3 top-1/2 text-slate-500 hover:text-slate-800"
            aria-label="Toggle password visibility"
          >
            <Icon
              :icon="showPassword ? 'heroicons-outline:eye-off' : 'heroicons-outline:eye'"
              class="w-5 h-5"
            />
          </button>
        </div>

        <p v-if="error" class="text-sm text-red-600">
          {{ error }}
        </p>

        <button
          type="submit"
          :disabled="loading"
          class="w-full rounded-md bg-blue-600 text-white py-2 text-sm font-medium hover:bg-blue-700 disabled:opacity-60"
        >
          {{ loading ? 'Logging in…' : 'Login' }}
        </button>
      </form>

      <p class="mt-4 text-center text-sm text-slate-500">
        Don&apos;t have an account?
        <RouterLink to="/register" class="text-blue-600 hover:underline"> Register </RouterLink>
      </p>
    </div>

    <footer class="fixed bottom-2 left-1/2 -translate-x-1/2 text-center text-sm text-gray-400 py-4">
      © Vincent Hu
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '@/api/auth'
import { useUserStore } from '@/stores/user'
import { Icon } from '@iconify/vue'
import { ROUTES } from '@/const/route.ts'

const userStore = useUserStore()
const router = useRouter()

const username = ref('')
const password = ref('')
const loading = ref(false)
const error = ref<string | null>(null)

const onSubmit = async () => {
  const res = await login({ username: username.value, password: password.value })

  if (!res.ok) {
    error.value = res.message
    return
  }

  userStore.setUser(res.data)

  await router.push(ROUTES.HOME)
}

const showPassword = ref(false)

const togglePassword = () => {
  showPassword.value = !showPassword.value
}

const isPwdShow = computed(() => password.value.length > 0)
const isNameShow = computed(() => username.value.length > 0)
</script>

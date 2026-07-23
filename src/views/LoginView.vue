<script setup lang="ts">
import { computed, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

interface LoginForm {
  email: string
  password: string
}

const router = useRouter()
const auth = useAuthStore()

const form = reactive<LoginForm>({
  email: '',
  password: '',
})

const errors = reactive({
  email: '',
  password: '',
})

const isValid = computed(() => {
  return form.email.length > 0 && form.password.length > 0
})

const validate = (): boolean => {
  errors.email = ''
  errors.password = ''
  let valid = true

  if (!form.email) {
    errors.email = 'Email is required'
    valid = false
  } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
    errors.email = 'Please enter a valid email'
    valid = false
  }

  if (!form.password) {
    errors.password = 'Password is required'
    valid = false
  } else if (form.password.length < 6) {
    errors.password = 'Password must be at least 6 characters'
    valid = false
  }

  return valid
}

const login = async (): Promise<void> => {
  if (!validate()) return
  try {
    await auth.login(form.email, form.password)
    router.push({ name: 'home' })
  } catch {
    // store already sets auth.error
  }
}

const loginWithGoogle = async (): Promise<void> => {
  try {
    await auth.loginWithGoogle()
    router.push({ name: 'home' })
  } catch {
    // store already sets auth.error
  }
}
</script>

<template>
  <form class="login-form" @submit.prevent="login">
    <h1>Login</h1>

    <div class="field">
      <label for="email">Email</label>
      <input
        id="email"
        v-model="form.email"
        type="email"
        autocomplete="email"
        placeholder="you@example.com"
      />
      <span v-if="errors.email" class="error">{{ errors.email }}</span>
    </div>

    <div class="field">
      <label for="password">Password</label>
      <input
        id="password"
        v-model="form.password"
        type="password"
        autocomplete="current-password"
      />
      <span v-if="errors.password" class="error">{{ errors.password }}</span>
    </div>

    <button type="submit" :disabled="auth.isLoading || !isValid">
      {{ auth.isLoading ? 'Logging in...' : 'Login' }}
    </button>

    <button type="button" :disabled="auth.isLoading" @click="loginWithGoogle">
      Login with Gmail
    </button>

    <p v-if="auth.error" class="error">{{ auth.error }}</p>
  </form>
</template>

<style scoped>
.login-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 360px;
  margin: 2rem auto;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.error {
  color: #c62828;
  font-size: 0.875rem;
}
</style>

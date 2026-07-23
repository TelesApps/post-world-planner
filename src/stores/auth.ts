import { computed, onScopeDispose, ref } from 'vue'
import { defineStore } from 'pinia'
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth'
import { app } from '@/firebase/config'

export const useAuthStore = defineStore('auth', () => {
  const auth = getAuth(app)
  const googleProvider = new GoogleAuthProvider()

  const user = ref<User | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const isAuthenticated = computed(() => user.value !== null)

  const setError = (err: unknown, fallback: string): void => {
    error.value = err instanceof Error ? err.message : fallback
  }

  const login = async (email: string, password: string): Promise<void> => {
    error.value = null
    isLoading.value = true
    try {
      await signInWithEmailAndPassword(auth, email, password)
    } catch (err) {
      setError(err, 'Login failed')
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const loginWithGoogle = async (): Promise<void> => {
    error.value = null
    isLoading.value = true
    try {
      await signInWithPopup(auth, googleProvider)
    } catch (err) {
      setError(err, 'Google login failed')
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const logout = async (): Promise<void> => {
    error.value = null
    try {
      await signOut(auth)
    } catch (err) {
      setError(err, 'Logout failed')
      throw err
    }
  }

  const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
    user.value = currentUser
  })

  onScopeDispose(() => {
    unsubscribe()
  })

  return {
    user,
    isLoading,
    error,
    isAuthenticated,
    login,
    loginWithGoogle,
    logout,
  }
})

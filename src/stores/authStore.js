import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { createUser, getUsers } from '@/services/authApi'

const STORAGE_KEY = 'petopia-auth-user'

export const useAuthStore = defineStore('auth', () => {
  const storedUser = localStorage.getItem(STORAGE_KEY)
  const currentUser = ref(storedUser ? JSON.parse(storedUser) : null)
  const isLoading = ref(false)
  const errorMessage = ref('')
  const isAuthenticated = computed(() => Boolean(currentUser.value))

  async function login(email, password) {
    isLoading.value = true; errorMessage.value = ''
    try {
      const users = await getUsers()
      const user = users.find((item) => item.email?.toLowerCase() === email.trim().toLowerCase() && item.password === password)
      if (!user) throw new Error('Email atau password salah.')
      currentUser.value = user
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
      return user
    } catch (error) {
      errorMessage.value = error.message === 'Email atau password salah.' ? error.message : 'Login gagal. Periksa endpoint users dan koneksi internet.'
      throw error
    } finally { isLoading.value = false }
  }

  async function register(payload) {
    isLoading.value = true; errorMessage.value = ''
    try {
      const users = await getUsers()
      if (users.some((item) => item.email?.toLowerCase() === payload.email.toLowerCase())) throw new Error('Email sudah terdaftar.')
      const user = await createUser({ ...payload, role: payload.role || 'user' })
      return user
    } catch (error) {
      errorMessage.value = error.message === 'Email sudah terdaftar.' ? error.message : 'Registrasi gagal. Periksa endpoint users dan koneksi internet.'
      throw error
    } finally { isLoading.value = false }
  }

  function logout() { currentUser.value = null; localStorage.removeItem(STORAGE_KEY) }

  return { currentUser, isLoading, errorMessage, isAuthenticated, login, register, logout }
})

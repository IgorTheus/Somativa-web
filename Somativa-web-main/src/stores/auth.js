import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import * as api from '../services/auth'

// Usuário logado. A sessão é restaurada ao abrir o site (sobrevive ao F5).
export const useAuthStore = defineStore('auth', () => {
  const user = ref(api.getSession())
  const isLoggedIn = computed(() => !!user.value)

  async function login(credentials) {
    user.value = await api.signIn(credentials)
  }

  // Cria a conta e já entra nela (não há confirmação por e-mail).
  async function register(credentials) {
    await api.signUp(credentials)
    user.value = await api.signIn({ identifier: credentials.email, password: credentials.password })
  }

  function logout() {
    api.signOut()
    user.value = null
  }

  return { user, isLoggedIn, login, register, logout }
})

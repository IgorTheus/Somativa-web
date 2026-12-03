import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { useAuthStore } from './stores/auth'
import { useFavoritesStore } from './stores/favorites'
import './style.css'

// Pinia precisa ser instalado ANTES do router (o router consulta o usuário logado)
createApp(App).use(createPinia()).use(router).mount('#app')

// Token vencido: encerra a sessão e leva para o login.
window.addEventListener('auth:expired', () => {
  const auth = useAuthStore()
  if (!auth.isLoggedIn) return
  auth.logout()
  useFavoritesStore().reset()
  router.push({ name: 'login' })
})

import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { useAuthStore } from '../stores/auth'

const router = createRouter({
  history: createWebHistory(),
  scroll: (to) => (to.hash ? { el: to.hash, behavior: 'smooth' } : { top: 0 }),
  routes: [
    // telas de entrada: só para quem NÃO está logado. Quem já entrou cai direto no catálogo.
    { path: '/', name: 'home', component: HomeView, meta: { guestOnly: true, title: 'MangeFlix — filmes e séries para assistir agora' } },

    { path: '/login', name: 'login', component: () => import('../views/LoginView.vue'), meta: { guestOnly: true, title: 'Entrar — MangeFlix' } },
    { path: '/cadastro', name: 'cadastro', component: () => import('../views/SignupView.vue'), meta: { guestOnly: true, title: 'Criar conta — MangeFlix' } },

    // só para quem está logado
    { path: '/catalogo', name: 'catalogo', component: () => import('../views/CatalogView.vue'), meta: { requiresAuth: true, title: 'Catálogo — MangeFlix' } },
    { path: '/favoritos', name: 'favoritos', component: () => import('../views/FavoritesView.vue'), meta: { requiresAuth: true, title: 'Meus favoritos — MangeFlix' } },

    // qualquer endereço desconhecido volta para a home
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isLoggedIn) {
    // manda para o login e lembra onde a pessoa queria ir
    return { name: 'login', query: { redirect: to.fullPath } }
  }
  if (to.meta.guestOnly && auth.isLoggedIn) {
    return { name: 'catalogo' }
  }
})

router.afterEach((to) => {
  if (to.meta.title) document.title = to.meta.title
})

export default router

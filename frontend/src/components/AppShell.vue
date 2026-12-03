<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import Doodle from './Doodle.vue'
import { useAuthStore } from '../stores/auth'
import { useFavoritesStore } from '../stores/favorites'

// Moldura das telas de dentro (catálogo e favoritos): menu de navegação + logout.
const router = useRouter()
const auth = useAuthStore()
const favorites = useFavoritesStore()

const links = [
  { to: '/catalogo', label: 'Catálogo' },
  { to: '/favoritos', label: 'Meus favoritos', badge: true },
]

const scrolled = ref(false)
const onScroll = () => {
  scrolled.value = window.scrollY > 8
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  favorites.load()
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

// Sair do sistema: encerra a sessão, limpa o estado e volta para o login.
function logout() {
  auth.logout()
  favorites.reset()
  router.push({ name: 'login' })
}
</script>

<template>
  <div class="grain grain-dark relative min-h-screen bg-ink text-paper">
    <div
      class="sticky top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300"
      :class="scrolled ? 'border-line bg-ink/80 backdrop-blur-md' : 'border-transparent bg-transparent'"
    >
      <header
        class="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-8 gap-y-1 px-6 py-3 sm:h-[72px] sm:flex-nowrap sm:py-0"
      >
        <RouterLink to="/catalogo" class="group flex items-center gap-2">
          <span class="h-4 w-3 origin-bottom bg-brand transition-transform duration-300 group-hover:scale-y-125"></span>
          <span class="display text-[1.35rem] leading-none">MangeFlix</span>
        </RouterLink>

        <!-- No celular o menu desce para uma segunda linha -->
        <nav
          aria-label="Principal"
          class="order-last flex w-full items-center gap-7 pb-1 sm:order-none sm:w-auto sm:flex-1 sm:pb-0 sm:pl-2"
        >
          <RouterLink v-for="l in links" :key="l.to" :to="l.to" custom v-slot="{ href, navigate, isActive }">
            <a
              :href="href"
              :aria-current="isActive ? 'page' : undefined"
              class="relative py-2 text-[0.9rem] font-semibold transition-colors"
              :class="isActive ? 'text-paper' : 'text-muted hover:text-paper'"
              @click="navigate"
            >
              {{ l.label }}
              <span v-if="l.badge && favorites.count" class="ml-1 font-hand text-[1.2rem] leading-none text-brand">
                {{ favorites.count }}
              </span>
              <Doodle
                name="underline"
                class="pointer-events-none absolute -bottom-0.5 left-0 h-[7px] w-full text-brand"
                :class="{ on: isActive }"
              />
            </a>
          </RouterLink>
        </nav>

        <div class="flex items-center gap-4">
          <span class="hidden max-w-[220px] truncate text-[0.8rem] text-muted md:inline">{{ auth.user?.username || auth.user?.email }}</span>
          <button
            type="button"
            class="rounded-md border border-line px-3.5 py-2 text-[0.85rem] font-semibold transition-colors hover:bg-surface"
            @click="logout"
          >
            Sair
          </button>
        </div>
      </header>
    </div>

    <main class="relative">
      <slot />
    </main>

    <footer class="relative mx-auto flex h-[88px] max-w-[1200px] items-center justify-between px-6 text-[0.8rem] text-muted">
      <span>© 2026 MangeFlix</span>
      <span class="font-hand text-[1.5rem] leading-none">bom filme.</span>
    </footer>
  </div>
</template>

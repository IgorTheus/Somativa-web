<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'

const scrolled = ref(false)
const onScroll = () => {
  scrolled.value = window.scrollY > 8
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <div
    class="sticky top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300"
    :class="scrolled ? 'border-line bg-ink/80 backdrop-blur-md' : 'border-transparent bg-transparent'"
  >
    <header class="mx-auto flex h-[72px] w-full max-w-[1200px] items-center justify-between px-6">
      <div class="flex items-center gap-9">
        <RouterLink to="/" class="group flex items-center gap-2">
          <span class="h-4 w-3 origin-bottom bg-brand transition-transform duration-300 group-hover:scale-y-125"></span>
          <span class="display text-[1.35rem] leading-none">MangeFlix</span>
        </RouterLink>

        <nav class="hidden items-center gap-6 text-[0.85rem] text-muted sm:flex">
          <a href="#como-funciona" class="link-underline transition-colors hover:text-paper">Como funciona</a>
          <a href="#marca" class="link-underline transition-colors hover:text-paper">A marca</a>
        </nav>
      </div>

      <div class="flex items-center gap-2">
        <RouterLink
          to="/login"
          class="rounded-md px-3.5 py-2 text-[0.85rem] font-semibold transition-colors hover:bg-surface"
        >
          Entrar
        </RouterLink>
        <RouterLink
          to="/cadastro"
          class="rounded-md bg-brand px-4 py-2 text-[0.85rem] font-semibold transition hover:brightness-110 active:scale-[0.97]"
        >
          Criar conta
        </RouterLink>
      </div>
    </header>
  </div>
</template>

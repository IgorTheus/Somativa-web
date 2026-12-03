<script setup>
import { RouterLink } from 'vue-router'
import PosterCollage from './PosterCollage.vue'

// Esquerda: formulário (escuro, com grão). Direita: "mesa" em papel com pôsteres (só em telas grandes).
defineProps({
  picks: { type: Array, default: () => [3, 7, 8] },
  note: { type: String, default: '' }, // anotação à mão embaixo dos pôsteres
})
</script>

<template>
  <div class="min-h-screen bg-ink text-paper lg:grid lg:grid-cols-2">
    <main class="grain grain-dark relative flex min-h-screen flex-col px-6 py-8 lg:px-16 xl:px-24">
      <div class="relative">
        <RouterLink to="/" class="group inline-flex items-center gap-2">
          <span class="h-4 w-3 origin-bottom bg-brand transition-transform duration-300 group-hover:scale-y-125"></span>
          <span class="display text-[1.35rem] leading-none">MangeFlix</span>
        </RouterLink>
      </div>

      <div class="relative flex flex-1 items-center py-12">
        <div class="mx-auto w-full max-w-[420px] lg:mx-0">
          <slot />
        </div>
      </div>

      <p class="relative text-[0.8rem] text-muted">© 2026 MangeFlix</p>
    </main>

    <aside
      class="grain relative hidden flex-col items-center justify-center gap-10 bg-paper px-12 py-16 text-ink lg:flex"
    >
      <PosterCollage :picks="picks" class="relative max-w-[460px]" />
      <p v-if="note" class="relative rotate-1 font-hand text-[2rem] leading-none text-ink/70">{{ note }}</p>
    </aside>
  </div>
</template>

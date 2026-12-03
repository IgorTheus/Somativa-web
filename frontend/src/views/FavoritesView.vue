<script setup>
import { computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import AppShell from '../components/AppShell.vue'
import MovieCard from '../components/MovieCard.vue'
import Doodle from '../components/Doodle.vue'
import { useMoviesStore } from '../stores/movies'
import { useFavoritesStore } from '../stores/favorites'

const movies = useMoviesStore()
const favorites = useFavoritesStore()

// favoritos do usuário, na ordem em que ele guardou
const list = computed(() => favorites.ids.map((id) => movies.byId.get(id)).filter(Boolean))
const ready = computed(() => favorites.loaded && !movies.loading && (movies.items.length > 0 || movies.error))

onMounted(() => movies.fetch())
</script>

<template>
  <AppShell>
    <section class="mx-auto max-w-[1200px] px-6 pb-24 pt-10">
      <h1 class="headline text-[clamp(2.75rem,6vw,4.5rem)]">
        <span class="line-mask"><span style="--i: 0">Meus favoritos</span></span>
      </h1>
      <p
        v-if="list.length"
        class="mt-3 -rotate-1 font-hand text-[1.8rem] leading-none text-brand"
      >
        {{ list.length }} {{ list.length === 1 ? 'filme guardado' : 'filmes guardados' }}
      </p>

      <p v-if="favorites.error" role="alert" class="mt-6 text-[0.9rem] text-danger">{{ favorites.error }}</p>

      <!-- carregando -->
      <div v-if="!ready" class="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-4" aria-busy="true">
        <div v-for="n in 4" :key="n" class="aspect-[2/3] animate-pulse rounded-sm bg-surface"></div>
      </div>

      <!-- lista de favoritos: título, imagem e botão para remover -->
      <TransitionGroup v-else-if="list.length" name="fav" tag="div" class="mt-12 grid grid-cols-2 gap-x-6 gap-y-14 sm:grid-cols-3 lg:grid-cols-4">
        <MovieCard
          v-for="m in list"
          :key="m.id"
          :movie="m"
          compact
          favorite
          @toggle="favorites.toggle(m.id)"
        />
      </TransitionGroup>

      <!-- mensagem quando não há favoritos -->
      <div v-else class="mt-16 max-w-[520px]" role="status">
        <p class="headline text-[clamp(2rem,4vw,2.75rem)]">Nada por aqui ainda.</p>
        <p class="mt-4 text-[1.02rem] leading-relaxed text-muted">
          Você ainda não tem filmes favoritos. Abra o catálogo e toque em “Adicionar aos favoritos” nos que quiser guardar.
        </p>
        <div class="mt-8 flex items-end gap-3">
          <RouterLink
            to="/catalogo"
            class="rounded-[4px] bg-brand px-5 py-3 text-[0.9rem] font-semibold transition hover:brightness-110 active:translate-y-px"
          >
            Ver o catálogo
          </RouterLink>
          <span class="flex items-end gap-1 text-brand">
            <Doodle name="arrowUp" class="auto h-10 w-8 -rotate-12 -scale-x-100" style="--draw-delay: 0.6s" />
            <span class="-rotate-2 pb-1 font-hand text-[1.6rem] leading-none">comece por aqui</span>
          </span>
        </div>
      </div>
    </section>
  </AppShell>
</template>

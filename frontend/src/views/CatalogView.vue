<script setup>
import { computed, onMounted, ref } from 'vue'
import AppShell from '../components/AppShell.vue'
import MovieCard from '../components/MovieCard.vue'
import Doodle from '../components/Doodle.vue'
import { useMoviesStore } from '../stores/movies'
import { useFavoritesStore } from '../stores/favorites'

const movies = useMoviesStore()
const favorites = useFavoritesStore()

const genre = ref('Todos')
const genres = computed(() => ['Todos', ...new Set(movies.items.map((m) => m.genre))])
const shown = computed(() =>
  genre.value === 'Todos' ? movies.items : movies.items.filter((m) => m.genre === genre.value),
)

onMounted(() => movies.fetch())
</script>

<template>
  <AppShell>
    <section class="mx-auto max-w-[1200px] px-6 pb-24 pt-10">
      <h1 class="headline text-[clamp(2.75rem,6vw,4.5rem)]">
        <span class="line-mask"><span style="--i: 0">Catálogo</span></span>
      </h1>
      <p class="mt-3 -rotate-1 font-hand text-[1.8rem] leading-none text-brand">escolha com calma</p>

      <!-- Filtro por gênero: o escolhido ganha um círculo desenhado à mão -->
      <div v-if="movies.items.length" role="group" aria-label="Filtrar por gênero" class="mt-10 flex flex-wrap gap-x-2 gap-y-3">
        <button
          v-for="g in genres"
          :key="g"
          type="button"
          :aria-pressed="genre === g"
          class="relative px-4 py-2 text-[0.9rem] font-semibold transition-colors"
          :class="genre === g ? 'text-paper' : 'text-muted hover:text-paper'"
          @click="genre = g"
        >
          {{ g }}
          <Doodle
            name="circle"
            class="pointer-events-none absolute inset-0 h-full w-full text-brand [stroke-width:7]"
            :class="{ on: genre === g }"
          />
        </button>
      </div>

      <p v-if="favorites.error" role="alert" class="mt-6 text-[0.9rem] text-danger">{{ favorites.error }}</p>

      <!-- carregando -->
      <div v-if="movies.loading" class="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-4" aria-busy="true">
        <div v-for="n in 8" :key="n" class="aspect-[2/3] animate-pulse rounded-sm bg-surface"></div>
      </div>

      <!-- erro ao carregar -->
      <div v-else-if="movies.error" class="mt-12" role="alert">
        <p class="text-[1rem] text-danger">{{ movies.error }}</p>
        <button
          type="button"
          class="mt-4 rounded-[4px] bg-brand px-5 py-3 text-[0.9rem] font-semibold transition hover:brightness-110"
          @click="movies.fetch()"
        >
          Tentar de novo
        </button>
      </div>

      <!-- cartões organizados em grade -->
      <template v-else>
        <p class="mt-8 text-[0.85rem] text-muted">
          {{ shown.length }} {{ shown.length === 1 ? 'filme' : 'filmes' }}<template v-if="genre !== 'Todos'"> em {{ genre }}</template>
        </p>
        <div class="mt-8 grid grid-cols-2 gap-x-6 gap-y-14 sm:grid-cols-3 lg:grid-cols-4">
          <MovieCard
            v-for="m in shown"
            :key="m.id"
            :movie="m"
            :favorite="favorites.has(m.id)"
            @toggle="favorites.toggle(m.id)"
          />
        </div>
      </template>
    </section>
  </AppShell>
</template>

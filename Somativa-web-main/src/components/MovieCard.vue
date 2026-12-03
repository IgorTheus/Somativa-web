<script setup>
import { computed } from 'vue'
import PosterCard from './PosterCard.vue'

// Cartão de filme.
//  - Catálogo:  mostra pôster, título, ano, gênero, sinopse e o botão de favoritar.
//  - Favoritos: `compact` esconde a sinopse (título + imagem + botão remover).
const props = defineProps({
  movie: { type: Object, required: true },
  favorite: { type: Boolean, default: false },
  compact: { type: Boolean, default: false },
})
defineEmits(['toggle'])

// cada pôster com uma inclinação levemente diferente (como impressos soltos)
const tilts = ['-1.4deg', '0.9deg', '-0.6deg', '1.3deg', '-1deg', '0.6deg']
const tilt = computed(() => tilts[[...String(props.movie.id)].reduce((n, c) => n + c.charCodeAt(0), 0) % tilts.length])
</script>

<template>
  <article class="flex flex-col">
    <!-- o título já aparece em texto logo abaixo; o pôster é só imagem -->
    <div aria-hidden="true">
      <PosterCard :poster="movie" :style="{ '--r': tilt }" />
    </div>

    <div class="mt-5 flex flex-1 flex-col">
      <h3 class="headline text-[1.45rem]">{{ movie.title }}</h3>
      <p class="mt-1.5 text-[0.8rem] text-muted">{{ movie.year }} · {{ movie.genre }}</p>
      <p v-if="!compact" class="mt-3 text-[0.9rem] leading-relaxed text-paper/75">{{ movie.synopsis }}</p>

      <div class="mt-auto pt-5">
        <button
          type="button"
          :aria-pressed="favorite"
          :aria-label="`${favorite ? 'Remover' : 'Adicionar'} ${movie.title} ${favorite ? 'dos' : 'aos'} favoritos`"
          class="inline-flex w-full items-center justify-center gap-2 rounded-[4px] border px-3 py-2.5 text-[0.85rem] font-semibold transition active:translate-y-px"
          :class="
            favorite
              ? 'border-brand bg-brand text-paper hover:brightness-110'
              : 'border-paper/25 text-paper hover:border-paper hover:bg-surface'
          "
          @click="$emit('toggle')"
        >
          <!-- coração: a key refaz o elemento e dispara o "pulo" ao favoritar -->
          <svg
            :key="favorite"
            viewBox="0 0 100 100"
            class="h-4 w-4 shrink-0"
            :class="{ pop: favorite }"
            :fill="favorite ? 'currentColor' : 'none'"
            stroke="currentColor"
            stroke-width="9"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M50 86 C 18 62, 8 40, 18 26 C 28 12, 46 16, 50 32 C 54 16, 72 12, 82 26 C 92 40, 82 62, 50 86" />
          </svg>
          {{ favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos' }}
        </button>
      </div>
    </div>
  </article>
</template>

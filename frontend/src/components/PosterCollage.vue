<script setup>
import { computed } from 'vue'
import PosterCard from './PosterCard.vue'
import { titles } from '../data/titles'

// picks = índices de data/titles.js que entram na mesa (3 pôsteres)
const props = defineProps({
  picks: { type: Array, default: () => [0, 1, 2] },
})

// Pôsteres jogados sobre a mesa: cada um com sua inclinação e um pedaço de fita.
// --r = rotação, --d = atraso da animação de entrada, --tr = rotação da fita
const layout = [
  {
    pos: { left: '1%', top: '9%', width: '46%', zIndex: 2, '--r': '-6deg', '--d': '650ms' },
    tape: { left: '33%', top: '-3%', '--tr': '-9deg' },
  },
  {
    pos: { left: '45%', top: '0%', width: '45%', zIndex: 3, '--r': '4deg', '--d': '780ms' },
    tape: { left: '8%', top: '-2%', '--tr': '7deg' },
  },
  {
    pos: { left: '23%', top: '43%', width: '49%', zIndex: 1, '--r': '-2deg', '--d': '910ms' },
    tape: { left: '68%', top: '93%', '--tr': '-6deg' },
  },
]

const items = computed(() =>
  layout.map((l, i) => ({ ...l, poster: titles[props.picks[i]] })),
)
</script>

<template>
  <!-- A largura máxima vem de quem usa: <PosterCollage class="max-w-[560px]" /> -->
  <div class="relative mx-auto aspect-[5/6] w-full" aria-hidden="true">
    <div v-for="it in items" :key="it.poster.id" class="drop-in absolute" :style="it.pos">
      <PosterCard :poster="it.poster" />
      <span class="tape" :style="it.tape"></span>
    </div>
  </div>
</template>

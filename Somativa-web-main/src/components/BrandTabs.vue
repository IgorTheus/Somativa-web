<script setup>
import { computed, ref } from 'vue'
import PosterCard from './PosterCard.vue'
import Doodle from './Doodle.vue'
import { titles } from '../data/titles'

const tabs = [
  { id: 'Filmes', kind: 'Filme', text: 'Histórias completas, com começo, meio e fim numa sessão só.' },
  { id: 'Séries', kind: 'Série', text: 'Temporadas e episódios para acompanhar no seu ritmo.' },
]

const active = ref('Filmes')
const current = computed(() => tabs.find((t) => t.id === active.value))
const shown = computed(() => titles.filter((t) => t.kind === current.value.kind).slice(0, 4))

// pôsteres soltos: cada um com sua inclinação
const tilt = ['-3deg', '2.5deg', '1.5deg', '-2deg']
</script>

<template>
  <section id="marca" class="grain grain-dark relative bg-surface">
    <div
      class="relative mx-auto grid max-w-[1200px] items-center gap-16 px-6 py-28 lg:grid-cols-[1.05fr_0.95fr]"
    >
      <div>
        <h2 class="headline max-w-[17em] text-[clamp(2.1rem,4.2vw,3.4rem)]">
          A MangeFlix existe para que escolher o que assistir leve menos tempo do que assistir.
        </h2>
        <p class="mt-5 -rotate-2 font-hand text-[1.8rem] leading-none text-muted">— equipe MangeFlix</p>

        <!-- Aba ativa ganha um círculo desenhado à mão -->
        <div role="tablist" class="mt-14 flex gap-10">
          <button
            v-for="t in tabs"
            :key="t.id"
            role="tab"
            :aria-selected="active === t.id"
            class="headline relative px-1 text-[2.4rem] transition-colors"
            :class="active === t.id ? 'text-paper' : 'text-muted hover:text-paper'"
            @click="active = t.id"
          >
            {{ t.id }}
            <Doodle
              name="circle"
              class="pointer-events-none absolute left-[-1rem] top-[-0.45rem] h-[calc(100%+0.9rem)] w-[calc(100%+2rem)] text-brand"
              :class="{ on: active === t.id }"
            />
          </button>
        </div>

        <Transition name="swap" mode="out-in">
          <p :key="active" class="mt-5 max-w-[34ch] text-[1.02rem] leading-relaxed text-muted">
            {{ current.text }}
          </p>
        </Transition>
      </div>

      <Transition name="swap" mode="out-in">
        <div :key="active" class="mx-auto grid w-full max-w-[460px] grid-cols-2 gap-x-6 gap-y-6 px-2">
          <PosterCard
            v-for="(t, i) in shown"
            :key="t.id"
            :poster="t"
            :style="{ '--r': tilt[i] }"
            :class="i % 2 ? 'translate-y-10' : ''"
          />
        </div>
      </Transition>
    </div>
  </section>
</template>

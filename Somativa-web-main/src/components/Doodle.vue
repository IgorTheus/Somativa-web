<script setup>
// Rabiscos feitos à mão. Cada traço é um <path pathLength="1"> para o CSS poder "desenhá-lo".
// Cor = currentColor (use text-brand etc.). Para desenhar:
//   - dentro de um bloco com v-inview: desenha ao entrar na tela
//   - classe "on": desenha quando ativado (ex.: aba selecionada)
//   - classe "auto": desenha sozinho no carregamento
defineProps({
  name: { type: String, required: true },
})
</script>

<template>
  <svg
    v-if="name === 'underline'"
    class="doodle"
    viewBox="0 0 260 24"
    preserveAspectRatio="none"
    fill="none"
    stroke="currentColor"
    stroke-width="5"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path pathLength="1" d="M4 15 C 38 6, 76 19, 124 10 S 206 15, 256 6" />
    <path pathLength="1" stroke-width="3" style="--dd: 0.22s" d="M22 21 C 92 15, 168 22, 240 14" />
  </svg>

  <svg
    v-else-if="name === 'circle'"
    class="doodle"
    viewBox="0 0 200 80"
    preserveAspectRatio="none"
    fill="none"
    stroke="currentColor"
    stroke-width="4"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path pathLength="1" d="M120 6 C 60 2, 8 16, 8 40 C 8 66, 70 76, 124 72 C 176 68, 196 50, 190 30 C 184 12, 140 6, 96 8" />
  </svg>

  <svg
    v-else-if="name === 'arrowDown'"
    class="doodle"
    viewBox="0 0 70 90"
    fill="none"
    stroke="currentColor"
    stroke-width="4"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path pathLength="1" d="M18 6 C 10 30, 30 52, 44 78" />
    <path pathLength="1" style="--dd: 0.45s" d="M28 66 L45 82 L52 60" />
  </svg>

  <svg
    v-else-if="name === 'arrowUp'"
    class="doodle"
    viewBox="0 0 70 90"
    fill="none"
    stroke="currentColor"
    stroke-width="4"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path pathLength="1" d="M20 84 C 12 58, 30 34, 42 10" />
    <path pathLength="1" style="--dd: 0.45s" d="M26 24 L43 8 L52 28" />
  </svg>

  <svg
    v-else-if="name === 'check'"
    class="doodle"
    viewBox="0 0 100 100"
    fill="none"
    stroke="currentColor"
    stroke-width="7"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path pathLength="1" d="M10 54 C 22 62, 30 72, 38 86 C 52 58, 70 32, 92 12" />
  </svg>

  <svg
    v-else-if="name === 'play'"
    class="doodle"
    viewBox="0 0 100 100"
    fill="none"
    stroke="currentColor"
    stroke-width="6"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path pathLength="1" d="M22 12 C 18 38, 20 66, 24 90 C 52 76, 78 62, 92 50 C 66 36, 40 22, 22 12" />
  </svg>
</template>

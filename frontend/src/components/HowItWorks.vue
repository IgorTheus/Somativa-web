<script setup>
import Doodle from './Doodle.vue'
import vInview from '../directives/inview'
</script>

<template>
  <!-- Seção em "papel": quebra o fundo escuro e dá ritmo à página -->
  <section id="como-funciona" class="grain relative bg-paper text-ink">
    <div
      class="relative mx-auto grid max-w-[1200px] gap-14 px-6 py-28 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"
    >
      <div class="lg:sticky lg:top-32 lg:self-start">
        <h2 class="headline text-[clamp(2.9rem,6vw,5rem)]">Três passos</h2>
        <p class="mt-4 -rotate-2 font-hand text-[1.8rem] leading-none text-brand">(só três, prometo)</p>
      </div>

      <!-- Escada: cada passo recuado um pouco mais, ligados por setas à mão -->
      <ol v-inview class="flex flex-col gap-12">
        <li class="max-w-[30rem]">
          <div class="flex items-baseline gap-4">
            <span class="-rotate-6 font-hand text-[4.2rem] font-bold leading-none text-brand">1</span>
            <h3 class="headline text-[2rem]">Crie sua conta</h3>
          </div>
          <p class="mt-3 pl-[4.4rem] text-[1.02rem] leading-relaxed text-ink/70">
            Escolha um nome de usuário, informe e-mail e senha. A conta fica pronta na hora.
          </p>
          <Doodle name="arrowDown" class="ml-28 mt-6 h-16 w-14 -rotate-6 text-brand/80" style="--draw-delay: 0.3s" />
        </li>

        <li class="max-w-[30rem] md:ml-16">
          <div class="flex items-baseline gap-4">
            <span class="rotate-3 font-hand text-[4.2rem] font-bold leading-none text-brand">2</span>
            <h3 class="headline text-[2rem]">Escolha o que ver</h3>
          </div>
          <p class="mt-3 pl-[4.4rem] text-[1.02rem] leading-relaxed text-ink/70">
            Filmes e séries no mesmo catálogo, separados para achar rápido.
          </p>
          <Doodle name="arrowDown" class="ml-28 mt-6 h-16 w-14 rotate-6 text-brand/80" style="--draw-delay: 0.8s" />
        </li>

        <li class="max-w-[30rem] md:ml-32">
          <div class="flex items-center gap-4">
            <Doodle name="play" class="h-[3.4rem] w-[3.4rem] shrink-0 -rotate-6 text-brand" style="--draw-delay: 1.3s" />
            <h3 class="headline text-[2rem]">Dê o play</h3>
          </div>
          <p class="mt-3 pl-[4.4rem] text-[1.02rem] leading-relaxed text-ink/70">
            O vídeo começa na hora, transmitido pela internet. Nada para instalar no computador.
          </p>
        </li>
      </ol>
    </div>
  </section>
</template>
